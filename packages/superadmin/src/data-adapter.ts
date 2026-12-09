import { normalizeOrganizationLogoUrl } from './logo';
import type {
  SuperAdminApplication,
  SuperAdminData,
  SuperAdminFeatureFlag,
  SuperAdminPlan,
  SuperAdminRole,
  SuperAdminStatus,
  SuperAdminUser,
  SuperAdminUserOrganization,
} from './types';

interface WorkosUser {
  readonly id: string;
  readonly firstName: string | null;
  readonly lastName: string | null;
  readonly email: string;
  readonly createdAt: string;
}

interface WorkosOrganization {
  readonly id: string;
  readonly name: string;
  readonly createdAt: string;
  readonly metadata?: Record<string, string>;
}

interface WorkosOrganizationMembership {
  readonly userId: string;
  readonly status: string;
  readonly role: {
    readonly slug: string;
  };
}

interface WorkosFeatureFlag {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly description: string;
  readonly enabled: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

interface WorkosRole {
  readonly name: string;
  readonly slug: string;
}

interface WorkosListPageArgs {
  limit: number;
  order: 'desc';
  after?: string;
}

interface WorkosListPage<T> {
  readonly data: T[];
  readonly listMetadata?: { readonly after?: string | null };
}

const WORKOS_PAGE_SIZE = 100;
const WORKOS_MAX_PAGES = 1000;

/**
 * Every row of a WorkOS list, walking the `after` cursor. One page is not enough (WorkOS caps it
 * at 100), the SDK's `autoPagination()` returns only the first page when given a `limit`, and
 * `GET /organizations` without an explicit `order` leaves `after` empty: so an explicit
 * `order: 'desc'` and an explicit cursor, or the 101st organisation silently disappears.
 */
async function listAllWorkosPages<T>(
  fetchPage: (args: WorkosListPageArgs) => Promise<WorkosListPage<T>>,
): Promise<T[]> {
  const rows: T[] = [];
  let after: string | undefined;

  for (let pageIndex = 0; pageIndex < WORKOS_MAX_PAGES; pageIndex += 1) {
    const page = await fetchPage({
      limit: WORKOS_PAGE_SIZE,
      order: 'desc',
      ...(after ? { after } : {}),
    });
    rows.push(...page.data);

    const next = page.listMetadata?.after ?? undefined;
    if (!next || next === after) return rows;
    after = next;
  }

  return rows;
}

interface SuperAdminWorkosClient {
  readonly organizations: {
    listOrganizations: (args: WorkosListPageArgs) => Promise<WorkosListPage<WorkosOrganization>>;
    listOrganizationFeatureFlags: (args: {
      organizationId: string;
      limit: number;
    }) => Promise<{ data: WorkosFeatureFlag[] }>;
    listOrganizationRoles: (args: { organizationId: string }) => Promise<{ data: WorkosRole[] }>;
  };
  readonly userManagement: {
    listUsers: (args: WorkosListPageArgs) => Promise<WorkosListPage<WorkosUser>>;
    listOrganizationMemberships: (
      args: WorkosListPageArgs & { organizationId: string },
    ) => Promise<WorkosListPage<WorkosOrganizationMembership>>;
    getUser: (userId: string) => Promise<WorkosUser>;
  };
}

interface SuperAdminOrganizationDetails {
  readonly featureFlags: SuperAdminFeatureFlag[];
  readonly logoUrl: string | null;
  readonly roles: SuperAdminRole[];
  readonly users: SuperAdminUser[];
}

interface CreateSuperAdminDataLoaderOptions {
  readonly workos: SuperAdminWorkosClient;
  readonly getOrganizationLogoUrl?: (organizationId: string) => Promise<string | null>;
  readonly errorMessage?: string;
}

const emptyOrganizationDetails: SuperAdminOrganizationDetails = {
  featureFlags: [],
  logoUrl: null,
  roles: [],
  users: [],
};

function getMetadataValue(
  metadata: Record<string, string> | undefined,
  keys: readonly string[],
): string | undefined {
  return keys.map((key) => metadata?.[key]?.trim()).find(Boolean);
}

function normalizePlan(value: string | undefined): SuperAdminPlan | null {
  if (
    value === 'enterprise' ||
    value === 'professional' ||
    value === 'starter' ||
    value === 'free'
  ) {
    return value;
  }

  return null;
}

function normalizeStatus(value: string | undefined): SuperAdminStatus | null {
  if (value === 'attivo' || value === 'active') {
    return 'attivo';
  }

  if (value === 'prova' || value === 'trial') {
    return 'prova';
  }

  if (value === 'sospeso' || value === 'suspended') {
    return 'sospeso';
  }

  return null;
}

function formatUserName(user: Pick<WorkosUser, 'email' | 'firstName' | 'lastName'>): string {
  return `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim() || user.email;
}

function buildUserOrganizations(
  userId: string,
  applications: readonly SuperAdminApplication[],
): SuperAdminUserOrganization[] {
  return applications.flatMap((application) => {
    const membership = application.users.find((user) => user.id === userId);

    if (!membership) {
      return [];
    }

    return [
      {
        id: application.id,
        logoUrl: application.logoUrl,
        name: application.companyName,
        role: membership.role,
      },
    ];
  });
}

export function buildWeeklyUserRegistrations(
  users: readonly SuperAdminUser[],
  locale = 'en-US',
): { label: string; rangeLabel: string; value: number }[] {
  const shortFormatter = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
  });
  const longFormatter = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const today = new Date();
  const weeks = Array.from({ length: 8 }, (_, index) => {
    const weekStart = new Date(today);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(today.getDate() - (7 - index) * 7);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    return {
      end: weekEnd,
      label: `${shortFormatter.format(weekStart)} - ${shortFormatter.format(
        new Date(weekEnd.getTime() - 1),
      )}`,
      rangeLabel: `${longFormatter.format(weekStart)} - ${longFormatter.format(
        new Date(weekEnd.getTime() - 1),
      )}`,
      start: weekStart,
      value: 0,
    };
  });

  users.forEach((user) => {
    const createdAt = new Date(user.createdAt);
    const week = weeks.find((item) => createdAt >= item.start && createdAt < item.end);

    if (week) {
      week.value += 1;
    }
  });

  return weeks.map(({ label, rangeLabel, value }) => ({ label, rangeLabel, value }));
}

export function getApplicationById(
  data: SuperAdminData,
  applicationId: string,
): SuperAdminApplication | null {
  return data.applications.find((application) => application.id === applicationId) ?? null;
}

export function createSuperAdminDataLoader({
  workos,
  getOrganizationLogoUrl,
  errorMessage = 'Unable to load WorkOS data right now.',
}: CreateSuperAdminDataLoaderOptions): () => Promise<SuperAdminData> {
  async function listOrganizationUsers(organizationId: string): Promise<SuperAdminUser[]> {
    const memberships = await listAllWorkosPages((page) =>
      workos.userManagement.listOrganizationMemberships({ ...page, organizationId }),
    );

    const activeMemberships = memberships.filter((membership) => membership.status === 'active');

    return await Promise.all(
      activeMemberships.map(async (membership) => {
        const user = await workos.userManagement.getUser(membership.userId);

        return {
          id: user.id,
          name: formatUserName(user),
          email: user.email,
          role: membership.role.slug,
          organizationId,
          createdAt: user.createdAt,
        };
      }),
    );
  }

  async function listOrganizationFeatureFlags(
    organizationId: string,
  ): Promise<SuperAdminFeatureFlag[]> {
    const featureFlags = await workos.organizations.listOrganizationFeatureFlags({
      organizationId,
      limit: 100,
    });

    return featureFlags.data.map((featureFlag) => ({
      id: featureFlag.id,
      name: featureFlag.name,
      slug: featureFlag.slug,
      description: featureFlag.description,
      enabled: featureFlag.enabled,
      createdAt: featureFlag.createdAt,
      updatedAt: featureFlag.updatedAt,
    }));
  }

  async function listOrganizationRoles(organizationId: string): Promise<SuperAdminRole[]> {
    const roles = await workos.organizations.listOrganizationRoles({ organizationId });

    return roles.data.map((role) => ({
      name: role.name,
      slug: role.slug,
    }));
  }

  return async function getSuperAdminData(): Promise<SuperAdminData> {
    try {
      const [organizations, users] = await Promise.all([
        listAllWorkosPages((page) => workos.organizations.listOrganizations(page)),
        listAllWorkosPages((page) => workos.userManagement.listUsers(page)),
      ]);

      const organizationDetails: SuperAdminOrganizationDetails[] = await Promise.all(
        organizations.map(async (organization) => ({
          featureFlags: await listOrganizationFeatureFlags(organization.id).catch(
            () => [] as SuperAdminFeatureFlag[],
          ),
          logoUrl: normalizeOrganizationLogoUrl(
            (await getOrganizationLogoUrl?.(organization.id).catch(() => null)) ??
              getMetadataValue(organization.metadata, ['logoUrl', 'logo', 'organizationLogoUrl']) ??
              null,
          ),
          roles: await listOrganizationRoles(organization.id).catch(() => [] as SuperAdminRole[]),
          users: await listOrganizationUsers(organization.id).catch(() => [] as SuperAdminUser[]),
        })),
      );

      const applications = organizations.map((organization, index) => {
        const plan = normalizePlan(
          getMetadataValue(organization.metadata, ['plan', 'subscriptionPlan', 'tier']),
        );
        const status = normalizeStatus(
          getMetadataValue(organization.metadata, ['status', 'subscriptionStatus']),
        );
        const details = organizationDetails[index] ?? emptyOrganizationDetails;

        return {
          id: organization.id,
          name:
            getMetadataValue(organization.metadata, ['applicationName', 'appName']) ??
            organization.name,
          companyName: organization.name,
          logoUrl: details.logoUrl,
          plan,
          status,
          userCount: details.users.length,
          adminCount: details.users.filter((user) => user.role === 'admin').length,
          createdAt: organization.createdAt,
          roles: details.roles,
          featureFlags: details.featureFlags,
          users: details.users,
        };
      });

      const superAdminUsers = users.map((user) => ({
        id: user.id,
        name: formatUserName(user),
        email: user.email,
        organizations: buildUserOrganizations(user.id, applications),
        role: 'user',
        createdAt: user.createdAt,
      }));

      return { applications, users: superAdminUsers };
    } catch (error) {
      console.error('Unable to load super-admin data:', error);
      return {
        applications: [],
        users: [],
        error: errorMessage,
      };
    }
  };
}
