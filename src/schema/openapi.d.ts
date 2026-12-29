// Auto-generated from openapi/openapi.json by scripts/sync-openapi.mjs — DO NOT EDIT.

export interface paths {
    "/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Base */
        get: operations["base"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Health */
        get: operations["health"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Admin Token
         * @description Authenticate an admin and issue a token.
         */
        post: operations["admin_token"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/miniapp/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Admin Mini App Token
         * @description Authenticate an admin via Telegram MiniApp and issue a token.
         */
        post: operations["admin_mini_app_token"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Current Admin
         * @description Retrieve the current authenticated admin.
         */
        get: operations["get_current_admin"];
        put?: never;
        /**
         * Create Admin
         * @description Create a new admin.
         */
        post: operations["create_admin"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Modify Admin
         * @description Modify an existing admin's details.
         */
        put: operations["modify_admin"];
        post?: never;
        /**
         * Remove Admin
         * @description Remove an admin from the database.
         */
        delete: operations["remove_admin"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Modify Admin By Username */
        put: operations["modify_admin_by_username"];
        post?: never;
        /** Remove Admin By Username */
        delete: operations["remove_admin_by_username"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Modify Admin By Id */
        put: operations["modify_admin_by_id"];
        post?: never;
        /** Remove Admin By Id */
        delete: operations["remove_admin_by_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Admins
         * @description Fetch a list of admins with optional filters for pagination and username.
         */
        get: operations["get_admins"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight admin list
         * @description Returns only id and username for admins. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_admins_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Admin Usage
         * @description Get admin usage aggregated from user traffic.
         */
        get: operations["get_admin_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Admin Usage By Username */
        get: operations["get_admin_usage_by_username"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Admin Usage By Id */
        get: operations["get_admin_usage_by_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}/users/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Disable All Active Users
         * @description Disable all active users under a specific admin.
         */
        post: operations["disable_all_active_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}/users/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Disable All Active Users By Username */
        post: operations["disable_all_active_users_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}/users/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Disable All Active Users By Id */
        post: operations["disable_all_active_users_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}/users/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate All Disabled Users
         * @description Activate all disabled users under a specific admin.
         */
        post: operations["activate_all_disabled_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}/users/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activate All Disabled Users By Username */
        post: operations["activate_all_disabled_users_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}/users/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activate All Disabled Users By Id */
        post: operations["activate_all_disabled_users_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Remove All Users
         * @description Remove all users under a specific admin.
         */
        delete: operations["remove_all_users"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove All Users By Username */
        delete: operations["remove_all_users_by_username"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove All Users By Id */
        delete: operations["remove_all_users_by_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/{username}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset Admin Usage
         * @description Resets usage of admin.
         */
        post: operations["reset_admin_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-username/{username}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset Admin Usage By Username */
        post: operations["reset_admin_usage_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/by-id/{admin_id}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset Admin Usage By Id */
        post: operations["reset_admin_usage_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Admins
         * @description Delete selected admins by ID.
         */
        post: operations["bulk_delete_admins"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Reset Admins Usage
         * @description Reset usage for selected admins by ID.
         */
        post: operations["bulk_reset_admins_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable Admins
         * @description Disable selected admins by ID.
         */
        post: operations["bulk_disable_admins"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable Admins
         * @description Enable selected admins by ID.
         */
        post: operations["bulk_enable_admins"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/users/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable All Active Users
         * @description Disable all active users under selected admins.
         */
        post: operations["bulk_disable_all_active_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/users/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Activate All Disabled Users
         * @description Activate all disabled users under selected admins.
         */
        post: operations["bulk_activate_all_disabled_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admins/bulk/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Bulk Remove All Users
         * @description Remove all users under selected admins.
         */
        delete: operations["bulk_remove_all_users"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/api_key": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Api Key */
        post: operations["create_api_key"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/api_keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Api Keys */
        get: operations["list_api_keys"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/api_keys/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Bulk Delete Api Keys */
        post: operations["bulk_delete_api_keys"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/api_key/{key_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Api Key */
        get: operations["get_api_key"];
        put?: never;
        post?: never;
        /** Remove Api Key */
        delete: operations["remove_api_key"];
        options?: never;
        head?: never;
        /** Modify Api Key */
        patch: operations["modify_api_key"];
        trace?: never;
    };
    "/api/api_key/{key_id}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revoke Api Key */
        post: operations["revoke_api_key"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Roles
         * @description List all roles.
         */
        get: operations["get_roles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-roles/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Roles Simple
         * @description List all roles as lightweight id/name/is_owner tuples.
         */
        get: operations["get_roles_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-role/{role_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Role
         * @description Get a role by ID.
         */
        get: operations["get_role"];
        /**
         * Modify Role
         * @description Modify a role. Owner only. Owner role cannot be modified.
         */
        put: operations["modify_role"];
        post?: never;
        /**
         * Delete Role
         * @description Delete a role. Owner only. Built-in roles and in-use roles cannot be deleted.
         */
        delete: operations["delete_role"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Role
         * @description Create a new role. Owner only.
         */
        post: operations["create_role"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/setup/owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Owner
         * @description Create the owner admin using a one-time temp key.
         */
        post: operations["create_owner"];
        /**
         * Delete Owner
         * @description Delete the owner admin using a one-time temp key.
         */
        delete: operations["delete_owner"];
        options?: never;
        head?: never;
        /**
         * Reset Owner Password
         * @description Reset the owner admin's password using a one-time temp key.
         */
        patch: operations["reset_owner_password"];
        trace?: never;
    };
    "/api/setup/owner/upgrade": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Upgrade Owner
         * @description Upgrade an existing admin to owner using a one-time temp key.
         */
        post: operations["upgrade_owner"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/system": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get System Stats
         * @description Fetch system stats including memory, CPU, disk, and user metrics.
         */
        get: operations["get_system_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/system/resources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get System Resource Stats
         * @description Fetch system resource stats without user metrics.
         */
        get: operations["get_system_resource_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/system/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get System Users Stats
         * @description Fetch user stats and traffic metrics without system resource stats.
         */
        get: operations["get_system_users_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inbounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Inbounds
         * @description Retrieve inbound configurations grouped by protocol.
         */
        get: operations["get_inbounds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inbounds/details": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Inbound Details
         * @description Retrieve lightweight inbound metadata for dashboard forms.
         */
        get: operations["get_inbound_details"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/wireguard/subnets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Wireguard Subnets
         * @description Per-subnet WireGuard address usage: capacity, used/free counts and the first free IPs.
         */
        get: operations["get_wireguard_subnets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/workers/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Workers Health */
        get: operations["get_workers_health"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Settings */
        get: operations["get_settings"];
        /** Modify Settings */
        put: operations["modify_settings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settings/general": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get General Settings */
        get: operations["get_general_settings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/group": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a new group
         * @description Creates a new group in the system. Only authorized administrators can create groups.
         */
        post: operations["create_group"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List all groups
         * @description Retrieves a paginated list of all groups in the system. Requires admin authentication.
         */
        get: operations["get_all_groups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight group list
         * @description Returns only id and name for groups. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_groups_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/group/{group_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get group details
         * @description Retrieves detailed information about a specific group by its ID.
         */
        get: operations["get_group"];
        /**
         * Modify group
         * @description Updates an existing group's information. Only authorized administrators can modify groups.
         */
        put: operations["modify_group"];
        post?: never;
        /**
         * Remove group
         * @description Deletes a group from the system. Only authorized administrators can delete groups.
         */
        delete: operations["remove_group"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/bulk/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk add groups to users
         * @description Bulk assign groups to multiple users, users under specific admins, or all users.
         *
         *     - **group_ids**: List of group IDs to add (required)
         *     - **users**: Optional list of user IDs to assign the groups to
         *     - **admins**: Optional list of admin IDs — their users will be targeted
         *
         *     Notes:
         *     - If neither 'users' nor 'admins' are provided, groups will be added to *all users*
         *     - Existing user-group associations will be ignored (no duplication)
         *     - Returns list of affected users (those who received new group associations)
         */
        post: operations["bulk_add_groups_to_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/bulk/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk remove groups from users
         * @description Bulk remove groups from multiple users, users under specific admins, or all users.
         *
         *     - **group_ids**: List of group IDs to remove (required)
         *     - **users**: Optional list of user IDs to remove the groups from
         *     - **admins**: Optional list of admin IDs — their users will be targeted
         *
         *     Notes:
         *     - If neither 'users' nor 'admins' are provided, groups will be removed from *all users*
         *     - Only existing user-group associations will be removed
         *     - Returns list of affected users (those who had groups removed)
         */
        post: operations["bulk_remove_users_from_groups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Groups
         * @description Delete selected groups by ID.
         */
        post: operations["bulk_delete_groups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable Groups
         * @description Disable selected groups by ID.
         */
        post: operations["bulk_disable_groups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/groups/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable Groups
         * @description Enable selected groups by ID.
         */
        post: operations["bulk_enable_groups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/core": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Core Config
         * @description Create a new core configuration.
         */
        post: operations["create_core_config"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/core/reality-scan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Scan Reality Target */
        post: operations["scan_reality_target"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/cores/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reorder Core Configs
         * @description Persist the display order of core configurations.
         */
        put: operations["reorder_core_configs"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/core/{core_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Core Config
         * @description Get a core configuration by its ID.
         */
        get: operations["get_core_config"];
        /**
         * Modify Core Config
         * @description Update an existing core configuration.
         */
        put: operations["modify_core_config"];
        post?: never;
        /**
         * Delete Core Config
         * @description Delete a core configuration.
         */
        delete: operations["delete_core_config"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/cores": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get All Cores
         * @description Get a list of all core configurations.
         */
        get: operations["get_all_cores"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/cores/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight core list
         * @description Returns only id and name for cores. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_cores_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/core/{core_id}/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restart Core
         * @description restart nodes related to the core config
         */
        post: operations["restart_core"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/cores/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Cores
         * @description Delete selected cores by ID.
         */
        post: operations["bulk_delete_cores"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/client_template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Client Template */
        post: operations["create_client_template"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/client_template/{template_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Client Template */
        get: operations["get_client_template"];
        /** Modify Client Template */
        put: operations["modify_client_template"];
        post?: never;
        /** Remove Client Template */
        delete: operations["remove_client_template"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/client_templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Client Templates */
        get: operations["get_client_templates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/client_templates/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Client Templates Simple */
        get: operations["get_client_templates_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/client_templates/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Client Templates
         * @description Delete selected client templates by ID.
         */
        post: operations["bulk_delete_client_templates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/host/{host_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Host
         * @description get host by **id**
         */
        get: operations["get_host"];
        /**
         * Modify Host
         * @description modify host by **id**
         *
         *     **inbound_tag** must be available in one of the configured cores
         */
        put: operations["modify_host"];
        post?: never;
        /**
         * Remove Host
         * @description remove host by **id**
         */
        delete: operations["remove_host"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/hosts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Hosts
         * @description Get proxy hosts.
         */
        get: operations["get_hosts"];
        /**
         * Modify Hosts
         * @description Modify proxy hosts and update the configuration.
         */
        put: operations["modify_hosts"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/host/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Host
         * @description create a new host
         *
         *     **inbound_tag** must be available in one of the configured cores
         */
        post: operations["create_host"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/hosts/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Hosts
         * @description Delete selected hosts by ID.
         */
        post: operations["bulk_delete_hosts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/hosts/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable Hosts
         * @description Disable selected hosts by ID.
         */
        post: operations["bulk_disable_hosts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/hosts/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable Hosts
         * @description Enable selected hosts by ID.
         */
        post: operations["bulk_enable_hosts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Node Settings
         * @description Retrieve the current node settings.
         */
        get: operations["get_node_settings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Usage
         * @description Retrieve usage statistics for nodes within a specified date range.
         */
        get: operations["get_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/usage/outbounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Outbound Usage
         * @description Retrieve usage per outbound tag, over all nodes or one, within a date range.
         */
        get: operations["get_outbound_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/user_counts/{metric}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Count Metric
         * @description Retrieve one user activity/status count metric from node user usage rows.
         */
        get: operations["get_user_count_metric"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Nodes
         * @description Retrieve a list of all nodes. Accessible only to authorized admins.
         */
        get: operations["get_nodes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight node list
         * @description Returns only id and name for nodes. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_nodes_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/reconnect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconnect All Node
         * @description Trigger reconnection for all nodes or a specific core.
         */
        post: operations["reconnect_all_node"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reorder Nodes
         * @description Persist the display order of nodes.
         */
        put: operations["reorder_nodes"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create Node
         * @description Create a new node to the database.
         */
        post: operations["create_node"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Node
         * @description Retrieve details of a specific node by its ID.
         */
        get: operations["get_node"];
        /**
         * Modify Node
         * @description Modify a node's details. Only accessible to authorized admins.
         */
        put: operations["modify_node"];
        post?: never;
        /**
         * Remove Node
         * @description Remove a node and remove it from xray in the background.
         */
        delete: operations["remove_node"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update Node */
        post: operations["update_node"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/core_update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update Core */
        post: operations["update_core"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/geofiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update Geofiles */
        post: operations["update_geofiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset Node Usage
         * @description Reset node traffic usage (uplink and downlink).
         *     Creates a log entry in node_usage_reset_logs table.
         *     Only accessible to authorized admins.
         */
        post: operations["reset_node_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/reconnect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reconnect Node
         * @description Trigger a reconnection for the specified node. Only accessible to authorized admins.
         */
        post: operations["reconnect_node"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/sync": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Sync Node */
        put: operations["sync_node"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Node Logs
         * @description Stream logs for a specific node as Server-Sent Events.
         */
        get: operations["node_logs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Node Stats Periodic */
        get: operations["get_node_stats_periodic"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/realtime_stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Realtime Node Stats
         * @description Retrieve node real-time statistics.
         */
        get: operations["realtime_node_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/outbounds_latency": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Node Outbounds Latency
         * @description Retrieve outbound latency for one outbound or all outbounds of a node.
         */
        get: operations["node_outbounds_latency"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/realtime_stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Realtime Nodes Stats
         * @description Retrieve nodes real-time statistics.
         */
        get: operations["realtime_nodes_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/online_stats/{user_id}/ip": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Online Ip List All Nodes
         * @description Retrieve user ips from all nodes.
         */
        get: operations["user_online_ip_list_all_nodes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/online_stats/{user_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Online Stats
         * @description Retrieve user online stats by node.
         */
        get: operations["user_online_stats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/node/{node_id}/online_stats/{user_id}/ip": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Online Ip List
         * @description Retrieve user ips by node.
         */
        get: operations["user_online_ip_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/clear_usage_data/{table}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Clear usage data from a specified table
         * @description Deletes **all rows** from the selected usage data table. Use with caution.
         *
         *     Allowed tables:
         *         - `node_user_usages`: Deletes user-specific node usage traffic records.
         *         - `node_usages`: Deletes node-level aggregated traffic (uplink/downlink) records.
         *
         *     **Optional filters:**
         *         - `start`: ISO 8601 timestamp to filter from (inclusive)
         *         - `end`: ISO 8601 timestamp to filter to (exclusive)
         *
         *     ⚠️ This operation is irreversible. Ensure correct usage in production environments.
         */
        delete: operations["clear_usage_data"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Nodes
         * @description Delete selected nodes by ID.
         */
        post: operations["bulk_delete_nodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable Nodes
         * @description Disable selected nodes by ID.
         */
        post: operations["bulk_disable_nodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable Nodes
         * @description Enable selected nodes by ID.
         */
        post: operations["bulk_enable_nodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Reset Nodes Usage
         * @description Reset usage for selected nodes by ID.
         */
        post: operations["bulk_reset_nodes_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/reconnect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Reconnect Nodes
         * @description Reconnect selected nodes by ID.
         */
        post: operations["bulk_reconnect_nodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/nodes/bulk/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Update Nodes
         * @description Update selected nodes by ID.
         */
        post: operations["bulk_update_nodes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create User
         * @description Create a new user
         *
         *     - **username**: 3 to 32 characters, can include a-z, 0-9, and underscores.
         *     - **status**: User's status, defaults to `active`. Special rules if `on_hold`.
         *     - **expire**: UTC datetime for account expiration. Use `0` for unlimited.
         *     - **data_limit**: Max data usage in bytes (e.g., `1073741824` for 1GB). `0` means unlimited.
         *     - **data_limit_reset_strategy**: Defines how/if data limit resets. `no_reset` means it never resets.
         *     - **proxy_settings**: Dictionary of protocol settings (e.g., `vmess`, `vless`) will generate data for all protocol by default.
         *     - **group_ids**: List of group IDs to assign to the user.
         *     - **note**: Optional text field for additional user information or notes.
         *     - **on_hold_timeout**: UTC timestamp when `on_hold` status should start or end.
         *     - **on_hold_expire_duration**: Duration (in seconds) for how long the user should stay in `on_hold` status.
         *     - **next_plan**: Next user plan (resets after use).
         */
        post: operations["create_user"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User
         * @description Get user information
         */
        get: operations["get_user"];
        /**
         * Modify User
         * @description Modify an existing user
         *
         *     - **username**: Cannot be changed. Used to identify the user.
         *     - **status**: User's new status. Can be 'active', 'disabled', 'on_hold', 'limited', or 'expired'.
         *     - **expire**: UTC datetime for new account expiration. Set to `0` for unlimited, `null` for no change.
         *     - **data_limit**: New max data usage in bytes (e.g., `1073741824` for 1GB). Set to `0` for unlimited, `null` for no change.
         *     - **data_limit_reset_strategy**: New strategy for data limit reset. Options include 'daily', 'weekly', 'monthly', or 'no_reset'.
         *     - **proxies**: Dictionary of new protocol settings (e.g., `vmess`, `vless`). Empty dictionary means no change.
         *     - **group_ids**: List of new group IDs to assign to the user. Empty list means no change.
         *     - **note**: New optional text for additional user information or notes. `null` means no change.
         *     - **on_hold_timeout**: New UTC timestamp for when `on_hold` status should start or end. Only applicable if status is changed to 'on_hold'.
         *     - **on_hold_expire_duration**: New duration (in seconds) for how long the user should stay in `on_hold` status. Only applicable if status is changed to 'on_hold'.
         *     - **next_plan**: Next user plan (resets after use).
         *
         *     Note: Fields set to `null` or omitted will not be modified.
         */
        put: operations["modify_user"];
        post?: never;
        /**
         * Remove User
         * @description Remove a user
         */
        delete: operations["remove_user"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User By Username */
        get: operations["get_user_by_username"];
        /** Modify User By Username */
        put: operations["modify_user_by_username"];
        post?: never;
        /** Remove User By Username */
        delete: operations["remove_user_by_username"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User By Id */
        get: operations["get_user_by_id"];
        /** Modify User By Id */
        put: operations["modify_user_by_id"];
        post?: never;
        /** Remove User By Id */
        delete: operations["remove_user_by_id"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/disabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set User Disabled */
        put: operations["set_user_disabled"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/disabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set User Disabled By Username */
        put: operations["set_user_disabled_by_username"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/disabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set User Disabled By Id */
        put: operations["set_user_disabled_by_id"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset User Data Usage
         * @description Reset user data usage
         */
        post: operations["reset_user_data_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset User Data Usage By Username */
        post: operations["reset_user_data_usage_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset User Data Usage By Id */
        post: operations["reset_user_data_usage_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/revoke_sub": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke User Subscription
         * @description Revoke users subscription (Subscription link and proxies)
         */
        post: operations["revoke_user_subscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/revoke_sub": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revoke User Subscription By Username */
        post: operations["revoke_user_subscription_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/revoke_sub": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revoke User Subscription By Id */
        post: operations["revoke_user_subscription_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset Users Data Usage
         * @description Reset all users data usage
         */
        post: operations["reset_users_data_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/sub_update/chart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Users Sub Update Chart
         * @description Get subscription agent distribution over a period (optionally filtered by user_id/username).
         */
        get: operations["get_users_sub_update_chart"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/set_owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set Owner
         * @description Set a new owner (admin) for a user.
         */
        put: operations["set_owner"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/set_owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set Owner By Username */
        put: operations["set_owner_by_username"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/set_owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set Owner By Id */
        put: operations["set_owner_by_id"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/active_next": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Active Next Plan
         * @description Reset user by next plan
         */
        post: operations["active_next_plan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/active_next": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Active Next Plan By Username */
        post: operations["active_next_plan_by_username"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/active_next": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Active Next Plan By Id */
        post: operations["active_next_plan_by_id"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{user_id}/subscription/{client_type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Subscription By Id
         * @description Get a user's subscription content in the requested format.
         */
        get: operations["get_user_subscription_by_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/sub_update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Sub Update List
         * @description Get user subscription agent list
         */
        get: operations["get_user_sub_update_list"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/sub_update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User Sub Update List By Username */
        get: operations["get_user_sub_update_list_by_username"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/sub_update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User Sub Update List By Id */
        get: operations["get_user_sub_update_list_by_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Users
         * @description Get all users
         */
        get: operations["get_users"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight user list
         * @description Returns only id and username for users. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_users_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{username}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Usage
         * @description Get users usage
         */
        get: operations["get_user_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-username/{username}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User Usage By Username */
        get: operations["get_user_usage_by_username"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/by-id/{user_id}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get User Usage By Id */
        get: operations["get_user_usage_by_id"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Users Usage
         * @description Get all users usage
         */
        get: operations["get_users_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/counts/{metric}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Users Count Metric
         * @description Get one users activity/status count metric from usage rows.
         */
        get: operations["get_users_count_metric"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/expired": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Expired Users
         * @description Get cleanup-target users in the specified scope.
         *
         *     - **target**: `expired` | `limited` | `on_hold` | `disabled` | `inactive`
         *     - **expired_after** / **expired_before** UTC datetime (optional)
         *     - For `expired`: filters by expiration date.
         *     - For `limited` / `on_hold` / `disabled`: filters by last_status_change (when they entered that status).
         *     - For `inactive`: filters by last activity (online_at, or created_at if never online); expired_before is required.
         */
        get: operations["get_expired_users"];
        put?: never;
        post?: never;
        /**
         * Delete Expired Users
         * @description Delete cleanup-target users in the specified scope.
         *
         *     - **target**: `expired` | `limited` | `on_hold` | `disabled` | `inactive`
         *     - **expired_after** / **expired_before** UTC datetime (optional)
         *     - For `expired`: filters by expiration date.
         *     - For `limited` / `on_hold` / `disabled`: filters by last_status_change (when they entered that status).
         *     - For `inactive`: filters by last activity (online_at, or created_at if never online); expired_before is required.
         *     - **dry_run**: if true, returns users that would be deleted without deleting them.
         */
        delete: operations["delete_expired_users"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete Users
         * @description Delete selected users by ID.
         */
        post: operations["bulk_delete_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Reset Users Data Usage
         * @description Reset usage for selected users by ID.
         */
        post: operations["bulk_reset_users_data_usage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable Users
         * @description Disable selected users by ID.
         */
        post: operations["bulk_disable_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable Users
         * @description Enable selected users by ID.
         */
        post: operations["bulk_enable_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/revoke_sub": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Revoke Users Subscription
         * @description Revoke subscriptions for selected users by ID.
         */
        post: operations["bulk_revoke_users_subscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/set_owner": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Bulk Set Owner
         * @description Set a new owner for selected users by ID.
         */
        put: operations["bulk_set_owner"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/from_template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create User From Template */
        post: operations["create_user_from_template"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/from_template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Create Users From Template
         * @description Bulk create users from a template using configurable username strategies.
         *
         *     - Includes the template creation fields plus `count`, `strategy`, and `start_number` (for sequences).
         *     - **strategy**: Username generation strategy — `sequence` or `random`.
         *     - **start_number**: Optional starting suffix for `sequence` strategy. Defaults to `1` and does not parse numbers from the base username.
         *
         *     Returns subscription URLs for created users.
         */
        post: operations["bulk_create_users_from_template"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/apply_template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Apply Template To Users
         * @description Apply a user template to selected existing users by ID.
         */
        post: operations["bulk_apply_template_to_users"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/from_template/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Modify User With Template */
        put: operations["modify_user_with_template"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/from_template/by-username/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Modify User With Template By Username */
        put: operations["modify_user_with_template_by_username"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/from_template/by-id/{user_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Modify User With Template By Id */
        put: operations["modify_user_with_template_by_id"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/expire": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk sum/sub to expire of users
         * @description Bulk expire users based on the provided criteria.
         *
         *     - **amount**: amount to adjust the user's quota (in seconds, positive to increase, negative to decrease) required
         *     - **user_ids**: Optional list of user IDs to modify
         *     - **admins**: Optional list of admin IDs — their users will be targeted
         *     - **status**: Optional status to filter users (e.g., "expired", "active"), Empty means no filtering
         *     - **group_ids**: Optional list of group IDs to filter users by their group membership
         *     - **expire_after**: Optional UTC datetime to filter users whose expire date is on or after this date
         *     - **expire_before**: Optional UTC datetime to filter users whose expire date is on or before this date
         */
        post: operations["bulk_modify_users_expire"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/data_limit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk sum/sub to data limit of users
         * @description Bulk modify users' data limit based on the provided criteria.
         *
         *     - **amount**: amount to adjust the user's quota (positive to increase, negative to decrease) required
         *     - **user_ids**: Optional list of user IDs to modify
         *     - **admins**: Optional list of admin IDs — their users will be targeted
         *     - **status**: Optional status to filter users (e.g., "expired", "active"), Empty means no filtering
         *     - **group_ids**: Optional list of group IDs to filter users by their group membership
         *     - **expire_after**: Optional UTC datetime to filter users whose expire date is on or after this date
         *     - **expire_before**: Optional UTC datetime to filter users whose expire date is on or before this date
         */
        post: operations["bulk_modify_users_datalimit"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/bulk/proxy_settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Bulk modify users proxy settings */
        post: operations["bulk_modify_users_proxy_settings"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Subscription
         * @description Provides a subscription link based on the user agent (Clash, V2Ray, etc.).
         */
        get: operations["user_subscription"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        /**
         * User Subscription Headers
         * @description Provides subscription headers without response body.
         */
        head: operations["user_subscription_headers"];
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Subscription Info
         * @description Retrieves detailed information about the user's subscription.
         */
        get: operations["user_subscription_info"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/raw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** User Subscription Raw */
        get: operations["user_subscription_raw"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Subscription Apps
         * @description Get applications available for user's subscription.
         */
        get: operations["user_subscription_apps"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Sub User Usage
         * @description Fetches the usage statistics for the user within a specified date range.
         */
        get: operations["get_sub_user_usage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub/{token}/{client_type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * User Subscription With Client Type
         * @description Provides a subscription link based on the specified client type (e.g., Clash, V2Ray).
         */
        get: operations["user_subscription_with_client_type"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create User Template
         * @description Create a new user template
         *
         *     - **name** can be up to 64 characters
         *     - **data_limit** must be in bytes and larger or equal to 0
         *     - **expire_duration** must be in seconds and larger or equat to 0
         *     - **group_ids** list of group ids
         */
        post: operations["create_user_template"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_template/{template_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Template
         * @description Get User Template information with id
         */
        get: operations["get_user_template"];
        /**
         * Modify User Template
         * @description Modify User Template
         *
         *     - **name** can be up to 64 characters
         *     - **data_limit** must be in bytes and larger or equal to 0
         *     - **expire_duration** must be in seconds and larger or equat to 0
         *     - **group_ids** list of group ids
         */
        put: operations["modify_user_template"];
        post?: never;
        /**
         * Remove User Template
         * @description Remove a User Template by its ID
         */
        delete: operations["remove_user_template"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Templates
         * @description Get a list of User Templates with optional pagination
         */
        get: operations["get_user_templates"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_templates/simple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get lightweight user template list
         * @description Returns only id and name for user templates. Optimized for dropdowns and autocomplete.
         */
        get: operations["get_user_templates_simple"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_templates/bulk/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Delete User Templates
         * @description Delete selected user templates by ID.
         */
        post: operations["bulk_delete_user_templates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_templates/bulk/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Disable User Templates
         * @description Disable selected user templates by ID.
         */
        post: operations["bulk_disable_user_templates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user_templates/bulk/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk Enable User Templates
         * @description Enable selected user templates by ID.
         */
        post: operations["bulk_enable_user_templates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{user_id}/hwids": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get User Hwids
         * @description Get user's registered hardware IDs
         */
        get: operations["get_user_hwids"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{user_id}/hwids/{hwid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete User Hwid
         * @description Delete a specific hardware ID from user
         */
        delete: operations["delete_user_hwid"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/user/{user_id}/hwids/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reset User Hwids
         * @description Delete all hardware IDs for user
         */
        post: operations["reset_user_hwids"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Passkeys */
        get: operations["list_passkeys"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/admins/{admin_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Admin Passkeys */
        get: operations["list_admin_passkeys"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/admins/{admin_id}/{passkey_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete Admin Passkey */
        delete: operations["delete_admin_passkey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/{passkey_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete Passkey */
        delete: operations["delete_passkey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/login/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Passkey Login Options */
        post: operations["passkey_login_options"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/login/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Passkey Login Verify */
        post: operations["passkey_login_verify"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/register/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Passkey Register Options */
        post: operations["passkey_register_options"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/register/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Passkey Register Verify */
        post: operations["passkey_register_verify"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/admins/{admin_id}/register/options": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Admin Passkey Register Options */
        post: operations["admin_passkey_register_options"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin/passkey/admins/{admin_id}/register/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Admin Passkey Register Verify */
        post: operations["admin_passkey_register_verify"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** APIKeyCreate */
        APIKeyCreate: {
            /** Name */
            name: string;
            /** Note */
            note?: string | null;
            permissions?: components["schemas"]["RolePermissions"];
            /**
             * Inherit Permissions
             * @default true
             */
            inherit_permissions: boolean;
            /** Expire Date */
            expire_date?: string | null;
            /** Max Requests */
            max_requests?: number | null;
            /**
             * Delete On Limit
             * @default false
             */
            delete_on_limit: boolean;
            /** Admin Id */
            admin_id?: number | null;
        };
        /** APIKeyCreateResponse */
        APIKeyCreateResponse: {
            /** Name */
            name: string;
            /** Note */
            note?: string | null;
            permissions?: components["schemas"]["RolePermissions"];
            /**
             * Inherit Permissions
             * @default true
             */
            inherit_permissions: boolean;
            /** Expire Date */
            expire_date?: string | null;
            /** Max Requests */
            max_requests?: number | null;
            /**
             * Delete On Limit
             * @default false
             */
            delete_on_limit: boolean;
            /** Id */
            id: number;
            /** Admin Id */
            admin_id: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Api Key Trimmed */
            api_key_trimmed: string;
            /** Revoked At */
            revoked_at?: string | null;
            /** @default active */
            status: components["schemas"]["APIKeyStatus"];
            /**
             * Is Expired
             * @default false
             */
            is_expired: boolean;
            /**
             * Request Count
             * @default 0
             */
            request_count: number;
            /** Api Key */
            api_key: string;
        };
        /** APIKeyResponse */
        APIKeyResponse: {
            /** Name */
            name: string;
            /** Note */
            note?: string | null;
            permissions?: components["schemas"]["RolePermissions"];
            /**
             * Inherit Permissions
             * @default true
             */
            inherit_permissions: boolean;
            /** Expire Date */
            expire_date?: string | null;
            /** Max Requests */
            max_requests?: number | null;
            /**
             * Delete On Limit
             * @default false
             */
            delete_on_limit: boolean;
            /** Id */
            id: number;
            /** Admin Id */
            admin_id: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Api Key Trimmed */
            api_key_trimmed: string;
            /** Revoked At */
            revoked_at?: string | null;
            /** @default active */
            status: components["schemas"]["APIKeyStatus"];
            /**
             * Is Expired
             * @default false
             */
            is_expired: boolean;
            /**
             * Request Count
             * @default 0
             */
            request_count: number;
        };
        /**
         * APIKeyStatus
         * @enum {string}
         */
        APIKeyStatus: "active" | "disabled";
        /** APIKeyUpdate */
        APIKeyUpdate: {
            /** Admin Id */
            admin_id?: number | null;
            /** Name */
            name?: string | null;
            /** Note */
            note?: string | null;
            permissions?: components["schemas"]["RolePermissions"] | null;
            /** Inherit Permissions */
            inherit_permissions?: boolean | null;
            /** Expire Date */
            expire_date?: string | null;
            /** Max Requests */
            max_requests?: number | null;
            /**
             * Delete On Limit
             * @default false
             */
            delete_on_limit: boolean;
            status?: components["schemas"]["APIKeyStatus"] | null;
        };
        /** APIKeysPermissions */
        APIKeysPermissions: {
            /** Create */
            create?: boolean | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read Simple */
            read_simple?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** APIKeysResponse */
        APIKeysResponse: {
            /** Api Keys */
            api_keys: components["schemas"]["APIKeyResponse"][];
            /** Total */
            total: number;
        };
        /**
         * AdminBase
         * @description Minimal admin model containing only the username.
         */
        AdminBase: {
            /** Id */
            id?: number | null;
            /** Username */
            username: string;
        };
        /**
         * AdminContactInfo
         * @description Base model containing the core admin identification fields.
         */
        AdminContactInfo: {
            /** Id */
            id?: number | null;
            /** Username */
            username: string;
            /** Telegram Id */
            telegram_id?: number | null;
            /** Discord Webhook */
            discord_webhook?: string | null;
            /** Sub Domain */
            sub_domain?: string | null;
            /** Profile Title */
            profile_title?: string | null;
            /** Support Url */
            support_url?: string | null;
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][];
            notification_enable?: components["schemas"]["UserNotificationEnable"] | null;
        };
        /**
         * AdminCreate
         * @description Model for creating new admin accounts requiring username and password.
         */
        AdminCreate: {
            /** Password */
            password: string;
            /** Telegram Id */
            telegram_id?: number | null;
            /** Discord Webhook */
            discord_webhook?: string | null;
            /** Status */
            status?: ("active" | "disabled") | null;
            /** Data Limit */
            data_limit?: number | null;
            /** Sub Template */
            sub_template?: string | null;
            /** Sub Domain */
            sub_domain?: string | null;
            /** Profile Title */
            profile_title?: string | null;
            /** Support Url */
            support_url?: string | null;
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][] | null;
            /** Note */
            note?: string | null;
            notification_enable?: components["schemas"]["UserNotificationEnable"] | null;
            /** Role Id */
            role_id: number;
            permission_overrides?: components["schemas"]["RoleLimits"] | null;
            /** Username */
            username: string;
        };
        /**
         * AdminDetails
         * @description Complete admin model with all fields for database representation and API responses.
         */
        AdminDetails: {
            /** Id */
            id?: number | null;
            /** Username */
            username: string;
            /** Telegram Id */
            telegram_id?: number | null;
            /** Discord Webhook */
            discord_webhook?: string | null;
            /** Sub Domain */
            sub_domain?: string | null;
            /** Profile Title */
            profile_title?: string | null;
            /** Support Url */
            support_url?: string | null;
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][];
            notification_enable?: components["schemas"]["UserNotificationEnable"] | null;
            /**
             * Total Users
             * @default 0
             */
            total_users: number;
            /**
             * Used Traffic
             * @default 0
             */
            used_traffic: number;
            /** Data Limit */
            data_limit?: number | null;
            /** @default active */
            status: components["schemas"]["AdminStatus"];
            /** Sub Template */
            sub_template?: string | null;
            /** Lifetime Used Traffic */
            lifetime_used_traffic?: number | null;
            /** Note */
            note?: string | null;
            role?: components["schemas"]["AdminRoleData"] | null;
            permission_overrides?: components["schemas"]["RoleLimits"] | null;
            /** Is Disabled */
            readonly is_disabled: boolean;
            /** Is Limited */
            readonly is_limited: boolean;
        };
        /** AdminModify */
        AdminModify: {
            /** Password */
            password?: string | null;
            /** Telegram Id */
            telegram_id?: number | null;
            /** Discord Webhook */
            discord_webhook?: string | null;
            /** Status */
            status?: ("active" | "disabled") | null;
            /** Data Limit */
            data_limit?: number | null;
            /** Sub Template */
            sub_template?: string | null;
            /** Sub Domain */
            sub_domain?: string | null;
            /** Profile Title */
            profile_title?: string | null;
            /** Support Url */
            support_url?: string | null;
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][] | null;
            /** Note */
            note?: string | null;
            notification_enable?: components["schemas"]["UserNotificationEnable"] | null;
            /** Role Id */
            role_id?: number | null;
            permission_overrides?: components["schemas"]["RoleLimits"] | null;
        };
        /** AdminNotificationEnable */
        AdminNotificationEnable: {
            /**
             * Create
             * @default true
             */
            create: boolean;
            /**
             * Modify
             * @default true
             */
            modify: boolean;
            /**
             * Delete
             * @default true
             */
            delete: boolean;
            /**
             * Reset Usage
             * @default true
             */
            reset_usage: boolean;
            /**
             * Login
             * @default true
             */
            login: boolean;
            /**
             * Usage Limit Warning
             * @default true
             */
            usage_limit_warning: boolean;
            /** Usage Limit Warning Percentages */
            usage_limit_warning_percentages?: number[];
        };
        /** AdminRoleCreate */
        AdminRoleCreate: {
            /** Name */
            name: string;
            permissions?: components["schemas"]["RolePermissions"];
            limits?: components["schemas"]["RoleLimits"];
            features?: components["schemas"]["RoleFeatures"];
            access?: components["schemas"]["RoleAccess"];
            hwid?: components["schemas"]["RoleHWIDSettings"];
            /**
             * Disabled When Limited
             * @default false
             */
            disabled_when_limited: boolean;
            /**
             * Disconnect Users When Limited
             * @default true
             */
            disconnect_users_when_limited: boolean;
            /**
             * Disconnect Users When Disabled
             * @default true
             */
            disconnect_users_when_disabled: boolean;
        };
        /**
         * AdminRoleData
         * @description Runtime role data carried on AdminDetails — only the fields needed for permission checks.
         */
        AdminRoleData: {
            /** Id */
            id?: number | null;
            /**
             * Name
             * @default
             */
            name: string;
            /**
             * Is Owner
             * @default false
             */
            is_owner: boolean;
            permissions?: components["schemas"]["RolePermissions"];
            limits?: components["schemas"]["RoleLimits"];
            features?: components["schemas"]["RoleFeatures"];
            access?: components["schemas"]["RoleAccess"];
            hwid?: components["schemas"]["RoleHWIDSettings"];
            /**
             * Disabled When Limited
             * @default false
             */
            disabled_when_limited: boolean;
            /**
             * Disconnect Users When Limited
             * @default true
             */
            disconnect_users_when_limited: boolean;
            /**
             * Disconnect Users When Disabled
             * @default true
             */
            disconnect_users_when_disabled: boolean;
        };
        /** AdminRoleModify */
        AdminRoleModify: {
            /** Name */
            name?: string | null;
            permissions?: components["schemas"]["RolePermissions"] | null;
            limits?: components["schemas"]["RoleLimits"] | null;
            features?: components["schemas"]["RoleFeatures"] | null;
            access?: components["schemas"]["RoleAccess"] | null;
            hwid?: components["schemas"]["RoleHWIDSettings"] | null;
            /** Disabled When Limited */
            disabled_when_limited?: boolean | null;
            /** Disconnect Users When Limited */
            disconnect_users_when_limited?: boolean | null;
            /** Disconnect Users When Disabled */
            disconnect_users_when_disabled?: boolean | null;
        };
        /** AdminRoleResponse */
        AdminRoleResponse: {
            /** Name */
            name: string;
            permissions?: components["schemas"]["RolePermissions"];
            limits?: components["schemas"]["RoleLimits"];
            features?: components["schemas"]["RoleFeatures"];
            access?: components["schemas"]["RoleAccess"];
            hwid?: components["schemas"]["RoleHWIDSettings"];
            /**
             * Disabled When Limited
             * @default false
             */
            disabled_when_limited: boolean;
            /**
             * Disconnect Users When Limited
             * @default true
             */
            disconnect_users_when_limited: boolean;
            /**
             * Disconnect Users When Disabled
             * @default true
             */
            disconnect_users_when_disabled: boolean;
            /** Id */
            id: number;
            /** Is Owner */
            is_owner: boolean;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /** AdminRoleSimple */
        AdminRoleSimple: {
            /** Id */
            id: number;
            /** Name */
            name: string;
            /** Is Owner */
            is_owner: boolean;
        };
        /** AdminRolesResponse */
        AdminRolesResponse: {
            /** Roles */
            roles: components["schemas"]["AdminRoleResponse"][];
            /** Total */
            total: number;
        };
        /** AdminRolesSimpleResponse */
        AdminRolesSimpleResponse: {
            /** Roles */
            roles: components["schemas"]["AdminRoleSimple"][];
            /** Total */
            total: number;
        };
        /**
         * AdminSimple
         * @description Lightweight admin model with only id and username for performance.
         */
        AdminSimple: {
            /** Id */
            id: number;
            /** Username */
            username: string;
        };
        /**
         * AdminStatus
         * @enum {string}
         */
        AdminStatus: "active" | "disabled" | "limited";
        /** AdminsPermissions */
        AdminsPermissions: {
            /** Create */
            create?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read Simple */
            read_simple?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Reset Usage */
            reset_usage?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Passkeys */
            passkeys?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /**
         * AdminsResponse
         * @description Response model for admins list with pagination and statistics.
         */
        AdminsResponse: {
            /** Admins */
            admins: components["schemas"]["AdminDetails"][];
            /** Total */
            total: number;
            /** Active */
            active: number;
            /** Disabled */
            disabled: number;
            /** Limited */
            limited: number;
        };
        /**
         * AdminsSimpleResponse
         * @description Response model for lightweight admin list.
         */
        AdminsSimpleResponse: {
            /** Admins */
            admins: components["schemas"]["AdminSimple"][];
            /** Total */
            total: number;
        };
        /** Application */
        Application: {
            /** Name */
            name: string;
            /**
             * Icon Url
             * @default
             */
            icon_url: string;
            /**
             * Import Url
             * @default
             */
            import_url: string;
            /** Description */
            description?: {
                [key: string]: string;
            };
            /**
             * Recommended
             * @default false
             */
            recommended: boolean;
            /**
             * Show When Hwid Enabled
             * @default false
             */
            show_when_hwid_enabled: boolean;
            platform: components["schemas"]["Platform"];
            /** Download Links */
            download_links: components["schemas"]["DownloadLink"][];
        };
        /** BaseHost */
        BaseHost: {
            /** Id */
            id?: number | null;
            /** Remark */
            remark: string;
            /** Address */
            address?: string[];
            /** Inbound Tag */
            inbound_tag?: string | null;
            /** Port */
            port?: number | null;
            /** Sni */
            sni?: string[] | null;
            /** Host */
            host?: string[] | null;
            /** Path */
            path?: string | null;
            /** @default inbound_default */
            security: components["schemas"]["ProxyHostSecurity"];
            /** Alpn */
            alpn?: components["schemas"]["ProxyHostALPN"][] | null;
            /** @default  */
            fingerprint: components["schemas"]["ProxyHostFingerprint"];
            /** Allowinsecure */
            allowinsecure?: boolean | null;
            /**
             * Is Disabled
             * @default false
             */
            is_disabled: boolean;
            /** Http Headers */
            http_headers?: {
                [key: string]: string;
            } | null;
            transport_settings?: components["schemas"]["TransportSettings"] | null;
            mux_settings?: components["schemas"]["MuxSettings-Output"] | null;
            fragment_settings?: components["schemas"]["FragmentSettings"] | null;
            noise_settings?: components["schemas"]["NoiseSettings"] | null;
            /**
             * Random User Agent
             * @default false
             */
            random_user_agent: boolean;
            /**
             * Use Sni As Host
             * @default false
             */
            use_sni_as_host: boolean;
            /** Vless Route */
            vless_route?: string | null;
            /** Priority */
            priority: number;
            /** Status */
            status?: components["schemas"]["UserStatus"][] | null;
            ech?: components["schemas"]["ECHSettings"] | null;
            /** Pinned Peer Cert Sha256 */
            pinned_peer_cert_sha256?: string | null;
            /** Verify Peer Cert By Name */
            verify_peer_cert_by_name?: string[] | null;
            wireguard_overrides?: components["schemas"]["WireGuardHostOverrides"] | null;
            subscription_templates?: components["schemas"]["SubscriptionTemplates"] | null;
            final_mask_settings?: {
                [key: string]: unknown;
            } | null;
            /** Cipher Suites */
            cipher_suites?: string | null;
        };
        /** BaseNotificationEnable */
        BaseNotificationEnable: {
            /**
             * Create
             * @default true
             */
            create: boolean;
            /**
             * Modify
             * @default true
             */
            modify: boolean;
            /**
             * Delete
             * @default true
             */
            delete: boolean;
        };
        /** Body_admin_token */
        Body_admin_token: {
            /** Grant Type */
            grant_type?: string | null;
            /** Username */
            username: string;
            /**
             * Password
             * Format: password
             */
            password: string;
            /**
             * Scope
             * @default
             */
            scope: string;
            /** Client Id */
            client_id?: string | null;
            /**
             * Client Secret
             * Format: password
             */
            client_secret?: string | null;
        };
        /** Brutal */
        Brutal: {
            /**
             * Enable
             * @default false
             */
            enable: boolean;
            /** Up Mbps */
            up_mbps: number;
            /** Down Mbps */
            down_mbps: number;
        };
        /**
         * BulkAPIKeySelection
         * @description Model for bulk API key selection by IDs.
         */
        BulkAPIKeySelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkAdminSelection
         * @description Model for bulk admin selection by IDs
         */
        BulkAdminSelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkAdminsActionResponse
         * @description Response model for bulk admin actions.
         */
        BulkAdminsActionResponse: {
            /** Admins */
            admins: string[];
            /** Count */
            count: number;
        };
        /**
         * BulkClientTemplateSelection
         * @description Model for bulk client template selection by IDs
         */
        BulkClientTemplateSelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkCoreSelection
         * @description Model for bulk core selection by IDs
         */
        BulkCoreSelection: {
            /** Ids */
            ids?: number[];
        };
        /** BulkGroup */
        BulkGroup: {
            /** Group Ids */
            group_ids: number[];
            /** Has Group Ids */
            has_group_ids?: number[];
            /**
             * Has No Group
             * @default false
             */
            has_no_group: boolean;
            /** Admins */
            admins?: number[];
            /** Users */
            users?: number[];
            /**
             * Dry Run
             * @default false
             */
            dry_run: boolean;
        };
        /**
         * BulkGroupSelection
         * @description Model for bulk group selection by IDs
         */
        BulkGroupSelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkGroupsActionResponse
         * @description Response model for bulk group actions.
         */
        BulkGroupsActionResponse: {
            /** Groups */
            groups: string[];
            /** Count */
            count: number;
        };
        /**
         * BulkHostSelection
         * @description Model for bulk host selection by IDs
         */
        BulkHostSelection: {
            /** Ids */
            ids: number[];
        };
        /**
         * BulkHostsActionResponse
         * @description Response model for bulk host actions.
         */
        BulkHostsActionResponse: {
            /** Hosts */
            hosts: string[];
            /** Count */
            count: number;
        };
        /**
         * BulkNodeSelection
         * @description Model for bulk node selection by IDs
         */
        BulkNodeSelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkNodesActionResponse
         * @description Response model for bulk node actions.
         */
        BulkNodesActionResponse: {
            /** Nodes */
            nodes: string[];
            /** Count */
            count: number;
        };
        /** BulkUser */
        BulkUser: {
            /**
             * Dry Run
             * @default false
             */
            dry_run: boolean;
            /** Group Ids */
            group_ids?: number[];
            /** Admins */
            admins?: number[];
            /** Users */
            users?: number[];
            /** Status */
            status?: components["schemas"]["UserStatus"][];
            /** Expire After */
            expire_after?: string | null;
            /** Expire Before */
            expire_before?: string | null;
            /** Amount */
            amount: number;
        };
        /**
         * BulkUserTemplateSelection
         * @description Model for bulk user template selection by IDs
         */
        BulkUserTemplateSelection: {
            /** Ids */
            ids?: number[];
        };
        /**
         * BulkUserTemplatesActionResponse
         * @description Response model for bulk user template actions.
         */
        BulkUserTemplatesActionResponse: {
            /** Templates */
            templates: string[];
            /** Count */
            count: number;
        };
        /** BulkUsersActionResponse */
        BulkUsersActionResponse: {
            /** Users */
            users: string[];
            /** Count */
            count: number;
        };
        /**
         * BulkUsersApplyTemplate
         * @description Apply a user template to a selection of existing users (by ID).
         */
        BulkUsersApplyTemplate: {
            /** User Template Id */
            user_template_id: number;
            /** Note */
            note?: string | null;
            /** Ids */
            ids?: number[];
        };
        /** BulkUsersCreateResponse */
        BulkUsersCreateResponse: {
            /** Subscription Urls */
            subscription_urls?: string[];
            /**
             * Created
             * @default 0
             */
            created: number;
        };
        /** BulkUsersFromTemplate */
        BulkUsersFromTemplate: {
            /** User Template Id */
            user_template_id: number;
            /** Note */
            note?: string | null;
            /** Username */
            username?: string | null;
            /** Count */
            count: number;
            /** @default random */
            strategy: components["schemas"]["UsernameGenerationStrategy"];
            /**
             * Start Number
             * @description Starting suffix for sequence strategy (defaults to 1; base username digits are ignored)
             */
            start_number?: number | null;
        };
        /** BulkUsersProxy */
        BulkUsersProxy: {
            /**
             * Dry Run
             * @default false
             */
            dry_run: boolean;
            /** Group Ids */
            group_ids?: number[];
            /** Admins */
            admins?: number[];
            /** Users */
            users?: number[];
            /** Status */
            status?: components["schemas"]["UserStatus"][];
            /** Expire After */
            expire_after?: string | null;
            /** Expire Before */
            expire_before?: string | null;
            method?: components["schemas"]["ShadowsocksMethods"] | null;
        };
        /** BulkUsersSelection */
        BulkUsersSelection: {
            /** Ids */
            ids?: number[];
        };
        /** BulkUsersSetOwner */
        BulkUsersSetOwner: {
            /** Ids */
            ids?: number[];
            /** Admin Username */
            admin_username: string;
        };
        /**
         * CRUDPermissions
         * @description Standard create/read/read_simple/update/delete permissions.
         *     Used directly by: groups, templates, client_templates, cores, admin_roles.
         *     Also serves as base for resources with additional actions.
         */
        CRUDPermissions: {
            /** Create */
            create?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read Simple */
            read_simple?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** ClashMuxSettings */
        ClashMuxSettings: {
            /**
             * Enable
             * @default false
             */
            enable: boolean;
            /** @default smux */
            protocol: components["schemas"]["MultiplexProtocol"];
            /** Max Connections */
            max_connections?: number | null;
            /** Max Streams */
            max_streams?: number | null;
            /** Min Streams */
            min_streams?: number | null;
            /**
             * Padding
             * @default false
             */
            padding: boolean;
            brutal?: components["schemas"]["Brutal"] | null;
            /**
             * Statistic
             * @default false
             */
            statistic: boolean;
            /**
             * Only Tcp
             * @default false
             */
            only_tcp: boolean;
        };
        /**
         * CleanupSettings
         * @description Automatic retention periods. ``None`` keeps the corresponding data indefinitely.
         */
        CleanupSettings: {
            /** Expired Users Retention Days */
            expired_users_retention_days?: number | null;
            /**
             * Include Limited Users
             * @default false
             */
            include_limited_users: boolean;
            /** Usage History Retention Days */
            usage_history_retention_days?: number | null;
            /** Node Stats Retention Days */
            node_stats_retention_days?: number | null;
            /** Usage Rollup Hourly After Days */
            usage_rollup_hourly_after_days?: number | null;
            /** Usage Rollup Half Day After Days */
            usage_rollup_half_day_after_days?: number | null;
            /** Usage Rollup Daily After Days */
            usage_rollup_daily_after_days?: number | null;
        };
        /**
         * ClientECHSettings
         * @description ECH settings shared by Mihomo and sing-box clients.
         */
        ClientECHSettings: {
            /** Config */
            config?: string | null;
            /** Query Server Name */
            query_server_name?: string | null;
        };
        /** ClientTemplateCreate */
        ClientTemplateCreate: {
            /** Name */
            name: string;
            template_type: components["schemas"]["ClientTemplateType"];
            /** Content */
            content: string;
            /**
             * Is Default
             * @default false
             */
            is_default: boolean;
        };
        /** ClientTemplateModify */
        ClientTemplateModify: {
            /** Name */
            name?: string | null;
            /** Content */
            content?: string | null;
            /** Is Default */
            is_default?: boolean | null;
        };
        /** ClientTemplateResponse */
        ClientTemplateResponse: {
            /** Id */
            id: number;
            /** Name */
            name: string;
            template_type: components["schemas"]["ClientTemplateType"];
            /** Content */
            content: string;
            /** Is Default */
            is_default: boolean;
            /** Is System */
            is_system: boolean;
        };
        /** ClientTemplateResponseList */
        ClientTemplateResponseList: {
            /** Count */
            count: number;
            /**
             * Templates
             * @default []
             */
            templates: components["schemas"]["ClientTemplateResponse"][];
        };
        /** ClientTemplateSimple */
        ClientTemplateSimple: {
            /** Id */
            id: number;
            /** Name */
            name: string;
            template_type: components["schemas"]["ClientTemplateType"];
            /** Is Default */
            is_default: boolean;
        };
        /**
         * ClientTemplateType
         * @enum {string}
         */
        ClientTemplateType: "clash_subscription" | "xray_subscription" | "singbox_subscription" | "user_agent" | "grpc_user_agent";
        /** ClientTemplatesSimpleResponse */
        ClientTemplatesSimpleResponse: {
            /** Templates */
            templates: components["schemas"]["ClientTemplateSimple"][];
            /** Total */
            total: number;
        };
        /**
         * ConfigFormat
         * @enum {string}
         */
        ConfigFormat: "links" | "links_base64" | "xray" | "wireguard" | "sing_box" | "clash" | "clash_meta" | "outline" | "block";
        /** Conflict */
        Conflict: {
            /**
             * Detail
             * @default Entity already exists
             */
            detail: string;
        };
        /** CoreCreate */
        CoreCreate: {
            /** Name */
            name?: string | null;
            /** Config */
            config: {
                [key: string]: unknown;
            };
            type?: components["schemas"]["CoreType"] | null;
            /** Exclude Inbound Tags */
            exclude_inbound_tags?: unknown[] | null;
            /** Fallbacks Inbound Tags */
            fallbacks_inbound_tags?: unknown[] | null;
        };
        /** CoreResponse */
        CoreResponse: {
            /** Name */
            name: string;
            /** Config */
            config: {
                [key: string]: unknown;
            };
            type?: components["schemas"]["CoreType"] | null;
            /** Exclude Inbound Tags */
            exclude_inbound_tags: string[];
            /** Fallbacks Inbound Tags */
            fallbacks_inbound_tags: string[];
            /** Id */
            id: number;
            /**
             * Sort Order
             * @default 0
             */
            sort_order: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /** CoreResponseList */
        CoreResponseList: {
            /** Count */
            count: number;
            /**
             * Cores
             * @default []
             */
            cores: components["schemas"]["CoreResponse"][];
        };
        /**
         * CoreSimple
         * @description Lightweight core model with only id, name and type for performance.
         */
        CoreSimple: {
            /** Id */
            id: number;
            /** Name */
            name: string;
            type?: components["schemas"]["CoreType"] | null;
        };
        /**
         * CoreType
         * @enum {string}
         */
        CoreType: "xray" | "wg" | "mtproto" | "singbox";
        /**
         * CoresSimpleResponse
         * @description Response model for lightweight core list.
         */
        CoresSimpleResponse: {
            /** Cores */
            cores: components["schemas"]["CoreSimple"][];
            /** Total */
            total: number;
        };
        /** CreateHost */
        CreateHost: {
            /** Id */
            id?: number | null;
            /** Remark */
            remark: string;
            /** Address */
            address?: string[];
            /** Inbound Tag */
            inbound_tag?: string | null;
            /** Port */
            port?: number | null;
            /** Sni */
            sni?: string[] | null;
            /** Host */
            host?: string[] | null;
            /** Path */
            path?: string | null;
            /** @default inbound_default */
            security: components["schemas"]["ProxyHostSecurity"];
            /** Alpn */
            alpn?: components["schemas"]["ProxyHostALPN"][] | null;
            /** @default  */
            fingerprint: components["schemas"]["ProxyHostFingerprint"];
            /** Allowinsecure */
            allowinsecure?: boolean | null;
            /**
             * Is Disabled
             * @default false
             */
            is_disabled: boolean;
            /** Http Headers */
            http_headers?: {
                [key: string]: string;
            } | null;
            transport_settings?: components["schemas"]["TransportSettings"] | null;
            mux_settings?: components["schemas"]["MuxSettings-Input"] | null;
            fragment_settings?: components["schemas"]["FragmentSettings"] | null;
            noise_settings?: components["schemas"]["NoiseSettings"] | null;
            /**
             * Random User Agent
             * @default false
             */
            random_user_agent: boolean;
            /**
             * Use Sni As Host
             * @default false
             */
            use_sni_as_host: boolean;
            /** Vless Route */
            vless_route?: string | null;
            /** Priority */
            priority: number;
            /** Status */
            status?: components["schemas"]["UserStatus"][] | null;
            ech?: components["schemas"]["ECHSettings"] | null;
            /** Pinned Peer Cert Sha256 */
            pinned_peer_cert_sha256?: string | null;
            /** Verify Peer Cert By Name */
            verify_peer_cert_by_name?: string[] | null;
            wireguard_overrides?: components["schemas"]["WireGuardHostOverrides"] | null;
            subscription_templates?: components["schemas"]["SubscriptionTemplates"] | null;
            final_mask_settings?: components["schemas"]["FinalMask"] | null;
            /** Cipher Suites */
            cipher_suites?: string | null;
        };
        /** CreateUserFromTemplate */
        CreateUserFromTemplate: {
            /** User Template Id */
            user_template_id: number;
            /** Note */
            note?: string | null;
            /** Username */
            username: string;
        };
        /** CustomVariable */
        CustomVariable: {
            /** Key */
            key: string;
            /**
             * Value
             * @default
             */
            value: string;
        };
        /**
         * DataLimitResetStrategy
         * @enum {string}
         */
        DataLimitResetStrategy: "no_reset" | "day" | "week" | "month" | "year";
        /** DownloadLink */
        DownloadLink: {
            /** Name */
            name: string;
            /** Url */
            url: string;
            language: components["schemas"]["Language"];
        };
        /**
         * ECHQueryStrategy
         * @enum {string}
         */
        ECHQueryStrategy: "none" | "half" | "full";
        /**
         * ECHSettings
         * @description Per-client ECH settings stored together on a host.
         */
        ECHSettings: {
            xray?: components["schemas"]["XrayECHSettings"] | null;
            mihomo?: components["schemas"]["ClientECHSettings"] | null;
            sing_box?: components["schemas"]["ClientECHSettings"] | null;
        };
        /** ExtraSettings */
        ExtraSettings: {
            /** @default chacha20-ietf-poly1305 */
            method: components["schemas"]["ShadowsocksMethods"] | null;
        };
        /** FinalMask */
        FinalMask: {
            /** Tcp */
            tcp?: components["schemas"]["FinalMaskTcpLayer"][] | null;
            /** Udp */
            udp?: components["schemas"]["FinalMaskUdpLayer"][] | null;
            quicParams?: components["schemas"]["FinalMaskQuicParams"] | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskDomainSettings */
        FinalMaskDomainSettings: {
            /** Domain */
            domain?: string | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskFragmentSettings */
        FinalMaskFragmentSettings: {
            /** Packets */
            packets?: string | null;
            /** Lengths */
            lengths?: (string | number)[] | null;
            /** Delays */
            delays?: (string | number)[] | null;
            /** Maxsplit */
            maxSplit?: string | number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskMkcpLegacySettings */
        FinalMaskMkcpLegacySettings: {
            /** Header */
            header?: string | null;
            /** Value */
            value?: string | null;
        } & {
            [key: string]: unknown;
        };
        /**
         * FinalMaskNoiseMaskItem
         * @description Packet item of the UDP noise mask. Unlike header-custom items, it also accepts exp, a packet template.
         */
        FinalMaskNoiseMaskItem: {
            /** Type */
            type?: string | null;
            /** Packet */
            packet?: string | number[] | null;
            /** Delay */
            delay?: string | number | null;
            /** Rand */
            rand?: number | string | null;
            /** Randrange */
            randRange?: string | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskNoiseSettings */
        FinalMaskNoiseSettings: {
            /** Reset */
            reset?: string | number | null;
            /** Noise */
            noise?: components["schemas"]["FinalMaskNoiseMaskItem"][] | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskPasswordSettings */
        FinalMaskPasswordSettings: {
            /** Password */
            password?: string | null;
        } & {
            [key: string]: unknown;
        };
        /**
         * FinalMaskQuicCongestion
         * @enum {string}
         */
        FinalMaskQuicCongestion: "reno" | "bbr" | "brutal" | "force-brutal";
        /** FinalMaskQuicParams */
        FinalMaskQuicParams: {
            congestion?: components["schemas"]["FinalMaskQuicCongestion"] | null;
            /** Debug */
            debug?: boolean | null;
            /** Bbrprofile */
            bbrProfile?: string | null;
            /** Brutalup */
            brutalUp?: string | number | null;
            /** Brutaldown */
            brutalDown?: string | number | null;
            udpHop?: components["schemas"]["FinalMaskUdpHop"] | null;
            /** Initstreamreceivewindow */
            initStreamReceiveWindow?: number | null;
            /** Maxstreamreceivewindow */
            maxStreamReceiveWindow?: number | null;
            /** Initconnectionreceivewindow */
            initConnectionReceiveWindow?: number | null;
            /** Maxconnectionreceivewindow */
            maxConnectionReceiveWindow?: number | null;
            /** Maxidletimeout */
            maxIdleTimeout?: number | null;
            /** Keepaliveperiod */
            keepAlivePeriod?: number | null;
            /** Disablepathmtudiscovery */
            disablePathMTUDiscovery?: boolean | null;
            /** Maxincomingstreams */
            maxIncomingStreams?: number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskRealmSettings */
        FinalMaskRealmSettings: {
            /** Url */
            url?: string | null;
            /** Stunservers */
            stunServers?: string[] | null;
            /** Tlsconfig */
            tlsConfig?: {
                [key: string]: unknown;
            } | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskSalamanderSettings */
        FinalMaskSalamanderSettings: {
            /** Password */
            password?: string | null;
            /** Packetsize */
            packetSize?: unknown | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskSudokuSettings */
        FinalMaskSudokuSettings: {
            /** Password */
            password?: string | null;
            /** Ascii */
            ascii?: string | null;
            /** Customtable */
            customTable?: string | null;
            /** Customtables */
            customTables?: string[] | null;
            /** Paddingmin */
            paddingMin?: number | null;
            /** Paddingmax */
            paddingMax?: number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskTcpHeaderCustomItem */
        FinalMaskTcpHeaderCustomItem: {
            /** Type */
            type?: string | null;
            /** Packet */
            packet?: string | number[] | null;
            /** Rand */
            rand?: number | null;
            /** Randrange */
            randRange?: string | null;
            /** Delay */
            delay?: number | string | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskTcpHeaderCustomSettings */
        FinalMaskTcpHeaderCustomSettings: {
            /** Clients */
            clients?: components["schemas"]["FinalMaskTcpHeaderCustomItem"][][] | null;
            /** Servers */
            servers?: components["schemas"]["FinalMaskTcpHeaderCustomItem"][][] | null;
            /** Errors */
            errors?: components["schemas"]["FinalMaskTcpHeaderCustomItem"][][] | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskTcpLayer */
        FinalMaskTcpLayer: {
            type: components["schemas"]["FinalMaskTcpType"];
            /** Settings */
            settings?: components["schemas"]["FinalMaskTcpHeaderCustomSettings"] | components["schemas"]["FinalMaskFragmentSettings"] | components["schemas"]["FinalMaskSudokuSettings"] | components["schemas"]["FinalMaskXmcSettings"] | {
                [key: string]: unknown;
            };
        } & {
            [key: string]: unknown;
        };
        /**
         * FinalMaskTcpType
         * @enum {string}
         */
        FinalMaskTcpType: "header-custom" | "fragment" | "sudoku" | "xmc";
        /** FinalMaskUdpHeaderCustomItem */
        FinalMaskUdpHeaderCustomItem: {
            /** Type */
            type?: string | null;
            /** Packet */
            packet?: string | number[] | null;
            /** Rand */
            rand?: number | null;
            /** Randrange */
            randRange?: string | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskUdpHeaderCustomSettings */
        FinalMaskUdpHeaderCustomSettings: {
            /** Client */
            client?: components["schemas"]["FinalMaskUdpHeaderCustomItem"][] | null;
            /** Server */
            server?: components["schemas"]["FinalMaskUdpHeaderCustomItem"][] | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskUdpHop */
        FinalMaskUdpHop: {
            /** Ports */
            ports?: string | null;
            /** Interval */
            interval?: string | number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskUdpHopSettings */
        FinalMaskUdpHopSettings: {
            /** Mode */
            mode: string;
            /** Interval */
            interval?: string | null;
            /** Remoteips */
            remoteIPs?: string[] | null;
            /** Remoteports */
            remotePorts?: string | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskUdpLayer */
        FinalMaskUdpLayer: {
            type: components["schemas"]["FinalMaskUdpType"];
            /** Settings */
            settings?: components["schemas"]["FinalMaskUdpHeaderCustomSettings"] | components["schemas"]["FinalMaskPasswordSettings"] | components["schemas"]["FinalMaskSudokuSettings"] | components["schemas"]["FinalMaskDomainSettings"] | components["schemas"]["FinalMaskXdnsSettings"] | components["schemas"]["FinalMaskXicmpSettings"] | components["schemas"]["FinalMaskNoiseSettings"] | components["schemas"]["FinalMaskSalamanderSettings"] | components["schemas"]["FinalMaskRealmSettings"] | components["schemas"]["FinalMaskUdpHopSettings"] | components["schemas"]["FinalMaskMkcpLegacySettings"] | {
                [key: string]: unknown;
            };
        } & {
            [key: string]: unknown;
        };
        /**
         * FinalMaskUdpType
         * @enum {string}
         */
        FinalMaskUdpType: "header-custom" | "mkcp-legacy" | "noise" | "salamander" | "sudoku" | "xdns" | "xicmp" | "realm" | "udphop" | "header-dns" | "header-dtls" | "header-srtp" | "header-utp" | "header-wechat" | "header-wireguard" | "mkcp-original" | "mkcp-aes128gcm";
        /** FinalMaskXdnsDomain */
        FinalMaskXdnsDomain: {
            /** Names */
            names?: string[];
            /** Lenlimit */
            lenLimit?: number | null;
            /** Labellimit */
            labelLimit?: number | null;
            /** Types */
            types?: number[] | null;
            /** Edns0 */
            edns0?: number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskXdnsResolver */
        FinalMaskXdnsResolver: {
            /** Addrs */
            addrs?: string[];
            /** Worker */
            worker?: number | null;
            /** Tlsconfig */
            tlsConfig?: {
                [key: string]: unknown;
            } | null;
            /** Quicconfig */
            quicConfig?: {
                [key: string]: unknown;
            } | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskXdnsSettings */
        FinalMaskXdnsSettings: {
            /** Domains */
            domains?: components["schemas"]["FinalMaskXdnsDomain"][] | null;
            /** Resolvers */
            resolvers?: components["schemas"]["FinalMaskXdnsResolver"][] | null;
            /** Extrapoll */
            extraPoll?: number | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskXicmpSettings */
        FinalMaskXicmpSettings: {
            /** Dgram */
            dgram?: boolean | null;
            /** Ips */
            ips?: string[] | null;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskXmcProfile */
        FinalMaskXmcProfile: {
            /** Username */
            username: string;
            /** Uuid */
            uuid: string;
            /** Texturesvalue */
            texturesValue: string;
            /** Texturessignature */
            texturesSignature: string;
        } & {
            [key: string]: unknown;
        };
        /** FinalMaskXmcSettings */
        FinalMaskXmcSettings: {
            /** Hostname */
            hostname?: string | null;
            /** Password */
            password?: string | null;
            /** Profiles */
            profiles?: components["schemas"]["FinalMaskXmcProfile"][] | null;
            /** Usernames */
            usernames?: string[] | null;
        } & {
            [key: string]: unknown;
        };
        /** Forbidden */
        Forbidden: {
            /**
             * Detail
             * @default You are not allowed to ...
             */
            detail: string;
        };
        /** FragmentSettings */
        FragmentSettings: {
            xray?: components["schemas"]["XrayFragmentSettings"] | null;
            sing_box?: components["schemas"]["SingBoxFragmentSettings"] | null;
        };
        /** GRPCSettings */
        GRPCSettings: {
            /**
             * Multi Mode
             * @default false
             */
            multi_mode: boolean;
            /** Idle Timeout */
            idle_timeout?: number | null;
            /** Health Check Timeout */
            health_check_timeout?: number | null;
            /**
             * Permit Without Stream
             * @default false
             */
            permit_without_stream: boolean;
            /** Initial Windows Size */
            initial_windows_size?: number | null;
        };
        /** General */
        General: {
            /** @default chacha20-ietf-poly1305 */
            default_method: components["schemas"]["ShadowsocksMethods"];
            /** @default activate */
            on_hold_timeout_action: components["schemas"]["OnHoldTimeoutAction"];
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][] | null;
            usage?: components["schemas"]["UsageSettings"];
            node_health?: components["schemas"]["NodeHealthSettings"];
            /**
             * Stop Nodes On Shutdown
             * @default true
             */
            stop_nodes_on_shutdown: boolean;
        };
        /**
         * GeoFilseRegion
         * @enum {string}
         */
        GeoFilseRegion: "iran" | "china" | "russia";
        /** GroupCreate */
        GroupCreate: {
            /** Name */
            name: string;
            /** Inbound Tags */
            inbound_tags: string[];
            /**
             * Is Disabled
             * @default false
             */
            is_disabled: boolean;
        };
        /** GroupModify */
        GroupModify: {
            /** Name */
            name: string;
            /**
             * Inbound Tags
             * @default []
             */
            inbound_tags: string[] | null;
            /**
             * Is Disabled
             * @default false
             */
            is_disabled: boolean;
        };
        /** GroupResponse */
        GroupResponse: {
            /** Name */
            name: string;
            /**
             * Inbound Tags
             * @default []
             */
            inbound_tags: string[] | null;
            /**
             * Is Disabled
             * @default false
             */
            is_disabled: boolean;
            /** Id */
            id: number;
            /**
             * Total Users
             * @default 0
             */
            total_users: number;
        };
        /**
         * GroupSimple
         * @description Lightweight group model with only id and name for performance.
         */
        GroupSimple: {
            /** Id */
            id: number;
            /** Name */
            name: string;
        };
        /** GroupsResponse */
        GroupsResponse: {
            /** Groups */
            groups: components["schemas"]["GroupResponse"][];
            /** Total */
            total: number;
        };
        /**
         * GroupsSimpleResponse
         * @description Response model for lightweight group list.
         */
        GroupsSimpleResponse: {
            /** Groups */
            groups: components["schemas"]["GroupSimple"][];
            /** Total */
            total: number;
        };
        /** HTTPException */
        HTTPException: {
            /** Detail */
            detail: string;
        };
        /** HTTPRequest */
        HTTPRequest: {
            /**
             * Version
             * @default 1.1
             */
            version: string;
            /** Headers */
            headers?: {
                [key: string]: string[];
            } | null;
            /**
             * Method
             * @default GET
             */
            method: string;
        };
        /** HTTPResponse */
        HTTPResponse: {
            /**
             * Version
             * @default 1.1
             */
            version: string;
            /** Headers */
            headers?: {
                [key: string]: string[];
            } | null;
            /**
             * Status
             * @default 200
             */
            status: string;
            /**
             * Reason
             * @default OK
             */
            reason: string;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /**
         * HWIDMode
         * @enum {string}
         */
        HWIDMode: "disabled" | "use_global" | "override";
        /** HWIDSettings */
        HWIDSettings: {
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /**
             * Forced
             * @default false
             */
            forced: boolean;
            /**
             * Require Hwid For Manual Sub
             * @default false
             */
            require_hwid_for_manual_sub: boolean;
            /** Fallback Limit */
            fallback_limit?: number | null;
            /** Min Limit */
            min_limit?: number | null;
            /** Max Limit */
            max_limit?: number | null;
        };
        /**
         * HeaderPlacement
         * @enum {string}
         */
        HeaderPlacement: "header" | "body_start" | "body_end";
        /** HostNotificationEnable */
        HostNotificationEnable: {
            /**
             * Create
             * @default true
             */
            create: boolean;
            /**
             * Modify
             * @default true
             */
            modify: boolean;
            /**
             * Delete
             * @default true
             */
            delete: boolean;
            /**
             * Modify Hosts
             * @default true
             */
            modify_hosts: boolean;
        };
        /** HostsPermissions */
        HostsPermissions: {
            /** Create */
            create?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** HwidsPermissions */
        HwidsPermissions: {
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** HysteriaSettings */
        HysteriaSettings: {
            /** Auth */
            auth?: string;
        };
        /** InboundSummary */
        InboundSummary: {
            /** Tag */
            tag: string;
            /** Protocol */
            protocol: string;
            /** Network */
            network?: string | null;
            /** Security */
            security?: string | null;
            /** Fingerprint */
            fingerprint?: string | null;
        };
        /** KCPSettings */
        KCPSettings: {
            /** Mtu */
            mtu?: number | null;
            /** Tti */
            tti?: number | null;
            /** Uplink Capacity */
            uplink_capacity?: number | null;
            /** Downlink Capacity */
            downlink_capacity?: number | null;
            /** Congestion */
            congestion?: boolean | null;
            /** Read Buffer Size */
            read_buffer_size?: number | null;
            /** Write Buffer Size */
            write_buffer_size?: number | null;
        };
        /**
         * Language
         * @enum {string}
         */
        Language: "fa" | "en" | "ru" | "zh";
        /** MasqueHostSettings */
        MasqueHostSettings: {
            /** Remote Dns */
            remote_dns?: string[] | null;
            xmux?: components["schemas"]["XMuxSettings"] | null;
        };
        /** MasqueSettings */
        MasqueSettings: {
            /** Password */
            password?: string;
        };
        /** ModifyUserByTemplate */
        ModifyUserByTemplate: {
            /** User Template Id */
            user_template_id: number;
            /** Note */
            note?: string | null;
        };
        /**
         * MultiplexProtocol
         * @enum {string}
         */
        MultiplexProtocol: "smux" | "yamux" | "h2mux";
        /** MuxSettings */
        "MuxSettings-Input": {
            sing_box?: components["schemas"]["SingBoxMuxSettings"] | null;
            clash?: components["schemas"]["ClashMuxSettings"] | null;
            xray?: components["schemas"]["XrayMuxSettings-Input"] | null;
        };
        /** MuxSettings */
        "MuxSettings-Output": {
            sing_box?: components["schemas"]["SingBoxMuxSettings"] | null;
            clash?: components["schemas"]["ClashMuxSettings"] | null;
            xray?: components["schemas"]["XrayMuxSettings-Output"] | null;
        };
        /** NextPlanModel */
        NextPlanModel: {
            /** User Template Id */
            user_template_id?: number | null;
            /** Data Limit */
            data_limit?: number | null;
            /** Expire */
            expire?: number | null;
            /**
             * Add Remaining Traffic
             * @default false
             */
            add_remaining_traffic: boolean;
        };
        /**
         * NodeConnectionType
         * @enum {string}
         */
        NodeConnectionType: "grpc" | "rest";
        /** NodeCoreUpdate */
        NodeCoreUpdate: {
            /**
             * Core Version
             * @default latest
             * @example v25.8.31
             */
            core_version: string;
        };
        /**
         * NodeCreate
         * @example {
         *       "address": "192.168.1.1",
         *       "api_key": "valid uuid",
         *       "connection_type": "grpc",
         *       "core_config_id": 1,
         *       "keep_alive": 60,
         *       "name": "DE node",
         *       "port": 62050,
         *       "server_ca": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----",
         *       "usage_coefficient": 1
         *     }
         */
        NodeCreate: {
            /** Name */
            name: string;
            /** Address */
            address: string;
            /**
             * Port
             * @default 62050
             */
            port: number;
            /**
             * Api Port
             * @default 62051
             */
            api_port: number;
            /**
             * Usage Coefficient
             * @default 1
             */
            usage_coefficient: number;
            connection_type: components["schemas"]["NodeConnectionType"];
            /** Server Ca */
            server_ca: string;
            /** Keep Alive */
            keep_alive: number;
            /** Core Config Id */
            core_config_id: number;
            /** Api Key */
            api_key: string;
            /**
             * Data Limit
             * @default 0
             */
            data_limit: number;
            /** @default no_reset */
            data_limit_reset_strategy: components["schemas"]["DataLimitResetStrategy"];
            /**
             * Reset Time
             * @default -1
             */
            reset_time: number;
            /**
             * Default Timeout
             * @default 10
             */
            default_timeout: number;
            /**
             * Internal Timeout
             * @default 15
             */
            internal_timeout: number;
            /** Proxy Url */
            proxy_url?: string | null;
        };
        /** NodeGeoFilesUpdate */
        NodeGeoFilesUpdate: {
            /**
             * @default iran
             * @example iran
             */
            region: components["schemas"]["GeoFilseRegion"];
        };
        /** NodeHealthSettings */
        NodeHealthSettings: {
            /**
             * Fail Threshold
             * @default 3
             */
            fail_threshold: number;
            /**
             * Recover Threshold
             * @default 2
             */
            recover_threshold: number;
            /**
             * Probe Timeout
             * @default 5
             */
            probe_timeout: number;
            /**
             * Max Backoff
             * @default 60
             */
            max_backoff: number;
        };
        /**
         * NodeModify
         * @example {
         *       "address": "192.168.1.1",
         *       "api_key": "valid uuid",
         *       "connection_type": "grpc",
         *       "core_config_id": 1,
         *       "keep_alive": 60,
         *       "name": "DE node",
         *       "port": 62050,
         *       "server_ca": "-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----",
         *       "status": "disabled",
         *       "usage_coefficient": 1
         *     }
         */
        NodeModify: {
            /** Name */
            name?: string | null;
            /** Address */
            address?: string | null;
            /** Port */
            port?: number | null;
            /**
             * Api Port
             * @default 62051
             */
            api_port: number;
            /** Usage Coefficient */
            usage_coefficient?: number | null;
            connection_type?: components["schemas"]["NodeConnectionType"] | null;
            /** Server Ca */
            server_ca?: string | null;
            /** Keep Alive */
            keep_alive?: number | null;
            /** Core Config Id */
            core_config_id?: number | null;
            /** Api Key */
            api_key?: string | null;
            /** Data Limit */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /** Reset Time */
            reset_time?: number | null;
            /** Default Timeout */
            default_timeout?: number | null;
            /** Internal Timeout */
            internal_timeout?: number | null;
            /** Proxy Url */
            proxy_url?: string | null;
            status?: components["schemas"]["NodeStatus"] | null;
        };
        /** NodeNotificationEnable */
        NodeNotificationEnable: {
            /**
             * Create
             * @default true
             */
            create: boolean;
            /**
             * Modify
             * @default true
             */
            modify: boolean;
            /**
             * Delete
             * @default true
             */
            delete: boolean;
            /**
             * Connect
             * @default true
             */
            connect: boolean;
            /**
             * Recovered
             * @default true
             */
            recovered: boolean;
            /**
             * Error
             * @default true
             */
            error: boolean;
            /**
             * Limited
             * @default true
             */
            limited: boolean;
            /**
             * Reset Usage
             * @default true
             */
            reset_usage: boolean;
        };
        /** NodeOutboundLatency */
        NodeOutboundLatency: {
            /** Name */
            name: string;
            /** Alive */
            alive: boolean;
            /** Delay */
            delay: number;
            /** Link */
            link: string;
            /** Last Seen Time */
            last_seen_time: number;
            /** Last Try Time */
            last_try_time: number;
            /** Source */
            source: string;
        };
        /**
         * NodeOutboundUsageStatsList
         * @description Usage per outbound tag; the key is the tag.
         */
        NodeOutboundUsageStatsList: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            /** Stats */
            stats: {
                [key: string]: components["schemas"]["NodeUsageStat"][];
            };
        };
        /** NodeOutboundsLatencyResponse */
        NodeOutboundsLatencyResponse: {
            /** Latencies */
            latencies: components["schemas"]["NodeOutboundLatency"][];
        };
        /** NodeRealtimeStats */
        NodeRealtimeStats: {
            /** Mem Total */
            mem_total: number;
            /** Mem Used */
            mem_used: number;
            /** Cpu Cores */
            cpu_cores: number;
            /** Cpu Usage */
            cpu_usage: number;
            /** Incoming Bandwidth Speed */
            incoming_bandwidth_speed: number;
            /** Outgoing Bandwidth Speed */
            outgoing_bandwidth_speed: number;
            /** Uptime */
            uptime: number;
        };
        /** NodeResponse */
        NodeResponse: {
            /** Name */
            name: string;
            /** Address */
            address: string;
            /**
             * Port
             * @default 62050
             */
            port: number;
            /**
             * Api Port
             * @default 62051
             */
            api_port: number;
            /**
             * Usage Coefficient
             * @default 1
             */
            usage_coefficient: number;
            connection_type: components["schemas"]["NodeConnectionType"];
            /** Server Ca */
            server_ca: string;
            /** Keep Alive */
            keep_alive: number;
            /** Core Config Id */
            core_config_id: number | null;
            /** Api Key */
            api_key: string | null;
            /**
             * Data Limit
             * @default 0
             */
            data_limit: number;
            /** @default no_reset */
            data_limit_reset_strategy: components["schemas"]["DataLimitResetStrategy"];
            /**
             * Reset Time
             * @default -1
             */
            reset_time: number;
            /**
             * Default Timeout
             * @default 10
             */
            default_timeout: number;
            /**
             * Internal Timeout
             * @default 15
             */
            internal_timeout: number;
            /** Proxy Url */
            proxy_url?: string | null;
            /** Id */
            id: number;
            /**
             * Sort Order
             * @default 0
             */
            sort_order: number;
            /** Xray Version */
            xray_version: string | null;
            /** Node Version */
            node_version: string | null;
            status: components["schemas"]["NodeStatus"];
            /** Message */
            message: string | null;
            /**
             * Uplink
             * @default 0
             */
            uplink: number;
            /**
             * Downlink
             * @default 0
             */
            downlink: number;
            /** Lifetime Uplink */
            lifetime_uplink?: number | null;
            /** Lifetime Downlink */
            lifetime_downlink?: number | null;
            /** Core Version */
            readonly core_version: string | null;
        };
        /** NodeSettings */
        NodeSettings: {
            /**
             * Min Node Version
             * @default v1.0.0
             */
            min_node_version: string;
        };
        /**
         * NodeSimple
         * @description Lightweight node model with only id and name for performance.
         */
        NodeSimple: {
            /** Id */
            id: number;
            /** Name */
            name: string;
            status: components["schemas"]["NodeStatus"];
            /** Core Config Id */
            core_config_id?: number | null;
        };
        /** NodeStats */
        NodeStats: {
            /**
             * Period Start
             * Format: date-time
             */
            period_start: string;
            /** Mem Usage Percentage */
            mem_usage_percentage: number;
            /** Cpu Usage Percentage */
            cpu_usage_percentage: number;
            /** Incoming Bandwidth Speed */
            incoming_bandwidth_speed: number;
            /** Outgoing Bandwidth Speed */
            outgoing_bandwidth_speed: number;
        };
        /** NodeStatsList */
        NodeStatsList: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            /** Stats */
            stats: components["schemas"]["NodeStats"][];
        };
        /**
         * NodeStatus
         * @enum {string}
         */
        NodeStatus: "connected" | "connecting" | "error" | "disabled" | "limited";
        /** NodeUsageStat */
        NodeUsageStat: {
            /**
             * Period Start
             * Format: date-time
             */
            period_start: string;
            /** Uplink */
            uplink: number;
            /** Downlink */
            downlink: number;
        };
        /** NodeUsageStatsList */
        NodeUsageStatsList: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            /** Stats */
            stats: {
                [key: string]: components["schemas"]["NodeUsageStat"][];
            };
        };
        /** NodesPermissions */
        NodesPermissions: {
            /** Create */
            create?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read Simple */
            read_simple?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Reconnect */
            reconnect?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update Core */
            update_core?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Logs */
            logs?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Stats */
            stats?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** NodesResponse */
        NodesResponse: {
            /** Nodes */
            nodes: components["schemas"]["NodeResponse"][];
            /** Total */
            total: number;
        };
        /**
         * NodesSimpleResponse
         * @description Response model for lightweight node list.
         */
        NodesSimpleResponse: {
            /** Nodes */
            nodes: components["schemas"]["NodeSimple"][];
            /** Total */
            total: number;
        };
        /** NoiseSettings */
        NoiseSettings: {
            /** Xray */
            xray?: components["schemas"]["XrayNoiseSettings"][] | null;
        };
        /** NotFound */
        NotFound: {
            /**
             * Detail
             * @default Entity {} not found
             */
            detail: string;
        };
        /**
         * NotificationChannel
         * @description Channel configuration for sending notifications to a specific entity
         */
        NotificationChannel: {
            /** Telegram Chat Id */
            telegram_chat_id?: number | null;
            /** Telegram Topic Id */
            telegram_topic_id?: number | null;
            /** Discord Webhook Url */
            discord_webhook_url?: string | null;
        };
        /**
         * NotificationChannels
         * @description Per-object notification channels
         */
        NotificationChannels: {
            admin?: components["schemas"]["NotificationChannel"];
            admin_role?: components["schemas"]["NotificationChannel"];
            core?: components["schemas"]["NotificationChannel"];
            group?: components["schemas"]["NotificationChannel"];
            host?: components["schemas"]["NotificationChannel"];
            node?: components["schemas"]["NotificationChannel"];
            user?: components["schemas"]["NotificationChannel"];
            user_template?: components["schemas"]["NotificationChannel"];
            api_key?: components["schemas"]["NotificationChannel"];
        };
        /** NotificationEnable */
        NotificationEnable: {
            admin?: components["schemas"]["AdminNotificationEnable"];
            admin_role?: components["schemas"]["BaseNotificationEnable"];
            core?: components["schemas"]["BaseNotificationEnable"];
            group?: components["schemas"]["BaseNotificationEnable"];
            host?: components["schemas"]["HostNotificationEnable"];
            node?: components["schemas"]["NodeNotificationEnable"];
            user?: components["schemas"]["UserNotificationEnable"];
            user_template?: components["schemas"]["BaseNotificationEnable"];
            api_key?: components["schemas"]["BaseNotificationEnable"];
            /**
             * Days Left
             * @default true
             */
            days_left: boolean;
            /**
             * Percentage Reached
             * @default true
             */
            percentage_reached: boolean;
        };
        /** NotificationSettings */
        NotificationSettings: {
            /**
             * Notify Telegram
             * @default false
             */
            notify_telegram: boolean;
            /**
             * Notify Discord
             * @default false
             */
            notify_discord: boolean;
            /** Telegram Api Token */
            telegram_api_token?: string | null;
            /** Telegram Chat Id */
            telegram_chat_id?: number | null;
            /** Telegram Topic Id */
            telegram_topic_id?: number | null;
            /** Discord Webhook Url */
            discord_webhook_url?: string | null;
            channels?: components["schemas"]["NotificationChannels"];
            /** Proxy Url */
            proxy_url?: string | null;
            /** Max Retries */
            max_retries: number;
        };
        /**
         * OnHoldTimeoutAction
         * @enum {string}
         */
        OnHoldTimeoutAction: "activate" | "disable" | "delete";
        /** OwnerCreateRequest */
        OwnerCreateRequest: {
            /** Key */
            key: string;
            /** Password */
            password: string;
            /** Username */
            username: string;
        };
        /** OwnerResetRequest */
        OwnerResetRequest: {
            /** Key */
            key: string;
            /** Password */
            password: string;
        };
        /** OwnerUpgradeRequest */
        OwnerUpgradeRequest: {
            /** Key */
            key: string;
            /** Username */
            username: string;
        };
        /** PasskeyAuthenticationRequest */
        PasskeyAuthenticationRequest: {
            /** Username */
            username?: string | null;
            /** Credential */
            credential: {
                [key: string]: unknown;
            };
        };
        /** PasskeyInfo */
        PasskeyInfo: {
            /** Id */
            id: number;
            /** Name */
            name: string;
        };
        /** PasskeyOptionsRequest */
        PasskeyOptionsRequest: {
            /** Username */
            username?: string | null;
        };
        /** PasskeyRegistrationRequest */
        PasskeyRegistrationRequest: {
            /** Credential */
            credential: {
                [key: string]: unknown;
            };
            /**
             * Name
             * @default This device
             */
            name: string;
        };
        /**
         * Period
         * @enum {string}
         */
        Period: "minute" | "hour" | "day" | "month";
        /**
         * PermissionScope
         * @description Scope for user-resource permissions. Stored as int in JSON for efficiency.
         * @enum {integer}
         */
        PermissionScope: 0 | 1 | 2;
        /**
         * Platform
         * @enum {string}
         */
        Platform: "android" | "ios" | "windows" | "macos" | "linux" | "appletv" | "androidtv";
        /**
         * ProxyHostALPN
         * @enum {string}
         */
        ProxyHostALPN: "http/1.1" | "h2" | "h3";
        /**
         * ProxyHostFingerprint
         * @enum {string}
         */
        ProxyHostFingerprint: "" | "chrome" | "firefox" | "safari" | "ios" | "android" | "edge" | "360" | "qq" | "random" | "randomized" | "randomizednoalpn" | "unsafe";
        /**
         * ProxyHostSecurity
         * @enum {string}
         */
        ProxyHostSecurity: "inbound_default" | "none" | "tls";
        /** ProxyTable */
        ProxyTable: {
            vmess?: components["schemas"]["VMessSettings"];
            vless?: components["schemas"]["VlessSettings"];
            trojan?: components["schemas"]["TrojanSettings"];
            shadowsocks?: components["schemas"]["ShadowsocksSettings"];
            wireguard?: components["schemas"]["WireGuardSettings"];
            hysteria?: components["schemas"]["HysteriaSettings"];
            masque?: components["schemas"]["MasqueSettings"];
        };
        /** RealityScanRequest */
        RealityScanRequest: {
            /**
             * Target
             * @description host or host:port to probe (port defaults to 443)
             */
            target: string;
            /**
             * Timeout
             * @description Per-probe timeout in seconds (1-20, default 10)
             */
            timeout?: number | null;
        };
        /** RealityScanResult */
        RealityScanResult: {
            /** Target */
            target: string;
            /** Host */
            host: string;
            /** Ip */
            ip?: string | null;
            /** Port */
            port: number;
            /** Sni */
            sni?: string | null;
            /**
             * Sni Discovered
             * @default false
             */
            sni_discovered: boolean;
            /** Feasible */
            feasible: boolean;
            /** Tls13 */
            tls13: boolean;
            /** Tls Version */
            tls_version?: string | null;
            /** H2 */
            h2: boolean;
            /** Alpn */
            alpn?: string | null;
            /** X25519 */
            x25519?: boolean | null;
            /** Post Quantum */
            post_quantum?: boolean | null;
            /** Curve */
            curve?: string | null;
            /**
             * H3
             * @default false
             */
            h3: boolean;
            /** Cert Valid */
            cert_valid: boolean;
            /** Cert Subject */
            cert_subject?: string | null;
            /** Cert Issuer */
            cert_issuer?: string | null;
            /** Not After */
            not_after?: string | null;
            /** Server Names */
            server_names?: string[];
            /** Latency Ms */
            latency_ms?: number | null;
            /** Reason */
            reason?: string | null;
        };
        /**
         * RemoveAPIKeysResponse
         * @description Response model for bulk API key deletion.
         */
        RemoveAPIKeysResponse: {
            /** Api Keys */
            api_keys: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveAdminsResponse
         * @description Response model for bulk admin deletion
         */
        RemoveAdminsResponse: {
            /** Admins */
            admins: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveClientTemplatesResponse
         * @description Response model for bulk client template deletion
         */
        RemoveClientTemplatesResponse: {
            /** Templates */
            templates: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveCoresResponse
         * @description Response model for bulk core deletion
         */
        RemoveCoresResponse: {
            /** Cores */
            cores: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveGroupsResponse
         * @description Response model for bulk group deletion
         */
        RemoveGroupsResponse: {
            /** Groups */
            groups: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveHostsResponse
         * @description Response model for bulk host deletion
         */
        RemoveHostsResponse: {
            /** Hosts */
            hosts: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveNodesResponse
         * @description Response model for bulk node deletion
         */
        RemoveNodesResponse: {
            /** Nodes */
            nodes: string[];
            /** Count */
            count: number;
        };
        /**
         * RemoveUserTemplatesResponse
         * @description Response model for bulk user template deletion
         */
        RemoveUserTemplatesResponse: {
            /** Templates */
            templates: string[];
            /** Count */
            count: number;
        };
        /** RemoveUsersResponse */
        RemoveUsersResponse: {
            /** Users */
            users: string[];
            /** Count */
            count: number;
        };
        /** ReorderRequest */
        ReorderRequest: {
            /** Ordered Ids */
            ordered_ids: number[];
        };
        /** RoleAccess */
        RoleAccess: {
            /**
             * Require Template
             * @default false
             */
            require_template: boolean;
            /** Allowed Template Ids */
            allowed_template_ids?: number[] | null;
            /** Allowed Group Ids */
            allowed_group_ids?: number[] | null;
        };
        /** RoleFeatures */
        RoleFeatures: {
            /**
             * Can Use Reset Strategy
             * @default true
             */
            can_use_reset_strategy: boolean;
            /**
             * Can Use Next Plan
             * @default true
             */
            can_use_next_plan: boolean;
        };
        /** RoleHWIDSettings */
        RoleHWIDSettings: {
            /**
             * Enabled
             * @default true
             */
            enabled: boolean;
            /**
             * Forced
             * @default false
             */
            forced: boolean;
            /**
             * Require Hwid For Manual Sub
             * @default false
             */
            require_hwid_for_manual_sub: boolean;
            /** Fallback Limit */
            fallback_limit?: number | null;
            /** Min Limit */
            min_limit?: number | null;
            /** Max Limit */
            max_limit?: number | null;
            /** @default use_global */
            mode: components["schemas"]["HWIDMode"];
        };
        /** RoleLimits */
        RoleLimits: {
            /** Max Users */
            max_users?: number | null;
            /** Data Limit Min */
            data_limit_min?: number | null;
            /** Data Limit Max */
            data_limit_max?: number | null;
            /** Expire Min */
            expire_min?: number | null;
            /** Expire Max */
            expire_max?: number | null;
            /** Min Hwid Per User */
            min_hwid_per_user?: number | null;
            /** Max Hwid Per User */
            max_hwid_per_user?: number | null;
            /** On Hold Timeout Min */
            on_hold_timeout_min?: number | null;
            /** On Hold Timeout Max */
            on_hold_timeout_max?: number | null;
        };
        /**
         * RolePermissions
         * @description Typed permission map. Missing resource or action = denied.
         *     Each action value is True (allowed), {"scope": N} (scoped), or None (denied).
         */
        RolePermissions: {
            users?: components["schemas"]["UsersPermissions"] | null;
            admins?: components["schemas"]["AdminsPermissions"] | null;
            nodes?: components["schemas"]["NodesPermissions"] | null;
            groups?: components["schemas"]["CRUDPermissions"] | null;
            hosts?: components["schemas"]["HostsPermissions"] | null;
            templates?: components["schemas"]["CRUDPermissions"] | null;
            client_templates?: components["schemas"]["CRUDPermissions"] | null;
            cores?: components["schemas"]["CRUDPermissions"] | null;
            settings?: components["schemas"]["SettingsPermissions"] | null;
            system?: components["schemas"]["SystemPermissions"] | null;
            hwids?: components["schemas"]["HwidsPermissions"] | null;
            admin_roles?: components["schemas"]["CRUDPermissions"] | null;
            api_keys?: components["schemas"]["APIKeysPermissions"] | null;
        };
        /**
         * RunMethod
         * @enum {string}
         */
        RunMethod: "webhook" | "long-polling";
        /** SettingsPermissions */
        SettingsPermissions: {
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read General */
            read_general?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** SettingsSchema */
        SettingsSchema: {
            telegram?: components["schemas"]["Telegram"] | null;
            webhook?: components["schemas"]["Webhook"] | null;
            notification_settings?: components["schemas"]["NotificationSettings"] | null;
            notification_enable?: components["schemas"]["NotificationEnable"] | null;
            subscription?: components["schemas"]["Subscription"] | null;
            hwid?: components["schemas"]["HWIDSettings"] | null;
            general?: components["schemas"]["General"] | null;
            cleanup?: components["schemas"]["CleanupSettings"] | null;
        };
        /**
         * ShadowsocksMethods
         * @enum {string}
         */
        ShadowsocksMethods: "aes-128-gcm" | "aes-256-gcm" | "chacha20-ietf-poly1305" | "xchacha20-poly1305";
        /** ShadowsocksSettings */
        ShadowsocksSettings: {
            /** Password */
            password?: string;
            /** @default chacha20-ietf-poly1305 */
            method: components["schemas"]["ShadowsocksMethods"];
        };
        /** SingBoxFragmentSettings */
        SingBoxFragmentSettings: {
            /**
             * Fragment
             * @default false
             */
            fragment: boolean;
            /**
             * Fragment Fallback Delay
             * @default
             */
            fragment_fallback_delay: string;
            /**
             * Record Fragment
             * @default false
             */
            record_fragment: boolean;
        };
        /** SingBoxMuxSettings */
        SingBoxMuxSettings: {
            /**
             * Enable
             * @default false
             */
            enable: boolean;
            /** @default smux */
            protocol: components["schemas"]["MultiplexProtocol"];
            /** Max Connections */
            max_connections?: number | null;
            /** Max Streams */
            max_streams?: number | null;
            /** Min Streams */
            min_streams?: number | null;
            /**
             * Padding
             * @default false
             */
            padding: boolean;
            brutal?: components["schemas"]["Brutal"] | null;
        };
        /** SubFormatEnable */
        SubFormatEnable: {
            /**
             * Links
             * @default true
             */
            links: boolean;
            /**
             * Links Base64
             * @default true
             */
            links_base64: boolean;
            /**
             * Xray
             * @default true
             */
            xray: boolean;
            /**
             * Wireguard
             * @default true
             */
            wireguard: boolean;
            /**
             * Sing Box
             * @default true
             */
            sing_box: boolean;
            /**
             * Clash
             * @default true
             */
            clash: boolean;
            /**
             * Clash Meta
             * @default true
             */
            clash_meta: boolean;
            /**
             * Outline
             * @default true
             */
            outline: boolean;
        };
        /** SubRule */
        SubRule: {
            /** Pattern */
            pattern: string;
            target: components["schemas"]["ConfigFormat"];
            /** Response Headers */
            response_headers?: {
                [key: string]: unknown;
            };
        };
        /** Subscription */
        Subscription: {
            /**
             * Url Prefix
             * @default
             */
            url_prefix: string;
            /**
             * Update Interval
             * @default 12
             */
            update_interval: number;
            /**
             * Support Url
             * @default https://t.me/
             */
            support_url: string;
            /**
             * Profile Title
             * @default Subscription
             */
            profile_title: string;
            /**
             * Announce
             * @default
             */
            announce: string;
            /**
             * Announce Url
             * @default
             */
            announce_url: string;
            /** Response Headers */
            response_headers?: {
                [key: string]: unknown;
            };
            /** @default header */
            header_placement: components["schemas"]["HeaderPlacement"];
            /** Rules */
            rules: components["schemas"]["SubRule"][];
            manual_sub_request?: components["schemas"]["SubFormatEnable"];
            /** Applications */
            applications?: components["schemas"]["Application"][];
            /**
             * Allow Browser Config
             * @default true
             */
            allow_browser_config: boolean;
            /**
             * Disable Sub Template
             * @default false
             */
            disable_sub_template: boolean;
            /**
             * Randomize Order
             * @default false
             */
            randomize_order: boolean;
            /** Custom Variables */
            custom_variables?: components["schemas"]["CustomVariable"][];
            /**
             * Clients Limit
             * @default 10
             */
            clients_limit: number;
        };
        /** SubscriptionTemplates */
        SubscriptionTemplates: {
            /** Xray */
            xray?: number | null;
        };
        /** SubscriptionUserResponse */
        SubscriptionUserResponse: {
            /** Expire */
            expire?: string | number | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /**
             * On Hold Expire Duration
             * @description on_hold_expire_duration can be 0 or greater in seconds
             */
            on_hold_expire_duration?: number | null;
            /** On Hold Timeout */
            on_hold_timeout?: string | number | null;
            /** Group Ids */
            group_ids?: number[] | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            next_plan?: components["schemas"]["NextPlanModel"] | null;
            /** Id */
            id: number;
            /** Username */
            username: string;
            status: components["schemas"]["UserStatus"];
            /** Used Traffic */
            used_traffic: number;
            /**
             * Lifetime Used Traffic
             * @default 0
             */
            lifetime_used_traffic: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Edit At */
            edit_at?: string | null;
            /** Online At */
            online_at?: string | null;
            /** Ip */
            ip?: string | null;
        };
        /** SystemPermissions */
        SystemPermissions: {
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** SystemResourceStats */
        SystemResourceStats: {
            /** Version */
            version: string;
            /** Uptime Seconds */
            uptime_seconds: number;
            /** Mem Total */
            mem_total?: number | null;
            /** Mem Used */
            mem_used?: number | null;
            /** Disk Total */
            disk_total?: number | null;
            /** Disk Used */
            disk_used?: number | null;
            /** Cpu Cores */
            cpu_cores?: number | null;
            /** Cpu Usage */
            cpu_usage?: number | null;
        };
        /** SystemStats */
        SystemStats: {
            /** Total User */
            total_user: number;
            /** Online Users */
            online_users: number;
            /** Active Users */
            active_users: number;
            /** On Hold Users */
            on_hold_users: number;
            /** Disabled Users */
            disabled_users: number;
            /** Expired Users */
            expired_users: number;
            /** Limited Users */
            limited_users: number;
            /** Incoming Bandwidth */
            incoming_bandwidth: number;
            /** Outgoing Bandwidth */
            outgoing_bandwidth: number;
            /** Version */
            version: string;
            /** Uptime Seconds */
            uptime_seconds: number;
            /** Mem Total */
            mem_total?: number | null;
            /** Mem Used */
            mem_used?: number | null;
            /** Disk Total */
            disk_total?: number | null;
            /** Disk Used */
            disk_used?: number | null;
            /** Cpu Cores */
            cpu_cores?: number | null;
            /** Cpu Usage */
            cpu_usage?: number | null;
        };
        /** SystemUsersStats */
        SystemUsersStats: {
            /** Total User */
            total_user: number;
            /** Online Users */
            online_users: number;
            /** Active Users */
            active_users: number;
            /** On Hold Users */
            on_hold_users: number;
            /** Disabled Users */
            disabled_users: number;
            /** Expired Users */
            expired_users: number;
            /** Limited Users */
            limited_users: number;
            /** Incoming Bandwidth */
            incoming_bandwidth: number;
            /** Outgoing Bandwidth */
            outgoing_bandwidth: number;
        };
        /** TcpSettings */
        TcpSettings: {
            /**
             * Header
             * @default none
             */
            header: string;
            request?: components["schemas"]["HTTPRequest"] | null;
            response?: components["schemas"]["HTTPResponse"] | null;
        };
        /** Telegram */
        Telegram: {
            /**
             * Enable
             * @default false
             */
            enable: boolean;
            /** Token */
            token?: string | null;
            /** Webhook Url */
            webhook_url?: string | null;
            /** Webhook Secret */
            webhook_secret?: string | null;
            /** Proxy Url */
            proxy_url?: string | null;
            /** @default webhook */
            method: components["schemas"]["RunMethod"];
            /**
             * Mini App Login
             * @default true
             */
            mini_app_login: boolean;
            /**
             * Mini App Web Url
             * @default
             */
            mini_app_web_url: string | null;
            /**
             * For Admins Only
             * @default true
             */
            for_admins_only: boolean;
        };
        /** Token */
        Token: {
            /** Access Token */
            access_token: string;
            /**
             * Token Type
             * @default bearer
             */
            token_type: string;
        };
        /** TransportSettings */
        TransportSettings: {
            xhttp_settings?: components["schemas"]["XHttpSettings"] | null;
            grpc_settings?: components["schemas"]["GRPCSettings"] | null;
            kcp_settings?: components["schemas"]["KCPSettings"] | null;
            tcp_settings?: components["schemas"]["TcpSettings"] | null;
            websocket_settings?: components["schemas"]["WebSocketSettings"] | null;
            masque_settings?: components["schemas"]["MasqueHostSettings"] | null;
            xdrive_settings?: components["schemas"]["XDriveHostSettings"] | null;
        };
        /** TrojanSettings */
        TrojanSettings: {
            /** Password */
            password?: string;
        };
        /** Unauthorized */
        Unauthorized: {
            /**
             * Detail
             * @default Not authenticated
             */
            detail: string;
        };
        /** UsageSettings */
        UsageSettings: {
            /**
             * Record Node Usage
             * @default true
             */
            record_node_usage: boolean;
            /**
             * Record Node Stats
             * @default false
             */
            record_node_stats: boolean;
            /**
             * Reset Usage Clean Chart Data
             * @default false
             */
            reset_usage_clean_chart_data: boolean;
            /**
             * Record Outbound Usage
             * @default false
             */
            record_outbound_usage: boolean;
        };
        /**
         * UsageTable
         * @enum {string}
         */
        UsageTable: "node_user_usages" | "node_usages" | "node_outbound_usages";
        /**
         * UserCountMetric
         * @enum {string}
         */
        UserCountMetric: "online" | "expired" | "limited";
        /** UserCountMetricStat */
        UserCountMetricStat: {
            /**
             * Period Start
             * Format: date-time
             */
            period_start: string;
            /** Count */
            count: number;
        };
        /** UserCountMetricStatsList */
        UserCountMetricStatsList: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            metric: components["schemas"]["UserCountMetric"];
            /**
             * Count During Period
             * @default 0
             */
            count_during_period: number;
            /** Stats */
            stats: {
                [key: string]: components["schemas"]["UserCountMetricStat"][];
            };
        };
        /** UserCreate */
        UserCreate: {
            proxy_settings?: components["schemas"]["ProxyTable"];
            /** Expire */
            expire?: string | number | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /** Note */
            note?: string | null;
            /**
             * On Hold Expire Duration
             * @description on_hold_expire_duration can be 0 or greater in seconds
             */
            on_hold_expire_duration?: number | null;
            /** On Hold Timeout */
            on_hold_timeout?: string | number | null;
            /** Group Ids */
            group_ids?: number[] | null;
            /** Auto Delete In Days */
            auto_delete_in_days?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            next_plan?: components["schemas"]["NextPlanModel"] | null;
            /** Username */
            username: string;
            status?: components["schemas"]["UserStatus"] | null;
        };
        /** UserHWIDListResponse */
        UserHWIDListResponse: {
            /** Hwids */
            hwids: components["schemas"]["UserHWIDResponse"][];
            /** Count */
            count: number;
        };
        /** UserHWIDResponse */
        UserHWIDResponse: {
            /** Id */
            id: number;
            /** Hwid */
            hwid: string;
            /** Device Os */
            device_os?: string | null;
            /** Os Version */
            os_version?: string | null;
            /** Device Model */
            device_model?: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Last Used At
             * Format: date-time
             */
            last_used_at: string;
        };
        /**
         * UserIPList
         * @description User IP list - mapping of IP addresses to connection counts
         */
        UserIPList: {
            /** Ips */
            ips: {
                [key: string]: number;
            };
        };
        /**
         * UserIPListAll
         * @description User IP lists for all nodes
         */
        UserIPListAll: {
            /** Nodes */
            nodes: {
                [key: string]: components["schemas"]["UserIPList"] | null;
            };
        };
        /** UserListItem */
        UserListItem: {
            proxy_settings?: components["schemas"]["ProxyTable"];
            /** Expire */
            expire?: string | number | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /** Note */
            note?: string | null;
            /**
             * On Hold Expire Duration
             * @description on_hold_expire_duration can be 0 or greater in seconds
             */
            on_hold_expire_duration?: number | null;
            /** On Hold Timeout */
            on_hold_timeout?: string | number | null;
            /** Group Ids */
            group_ids?: number[] | null;
            /** Auto Delete In Days */
            auto_delete_in_days?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            next_plan?: components["schemas"]["NextPlanModel"] | null;
            /** Id */
            id: number;
            /** Username */
            username: string;
            status: components["schemas"]["UserStatus"];
            /** Used Traffic */
            used_traffic: number;
            /**
             * Lifetime Used Traffic
             * @default 0
             */
            lifetime_used_traffic: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Edit At */
            edit_at?: string | null;
            /** Online At */
            online_at?: string | null;
            /**
             * Subscription Url
             * @default
             */
            subscription_url: string;
            admin?: components["schemas"]["AdminBase"] | null;
            /** Hwid Count */
            hwid_count?: number | null;
        };
        /** UserModify */
        UserModify: {
            proxy_settings?: components["schemas"]["ProxyTable"] | null;
            /** Expire */
            expire?: string | number | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /** Note */
            note?: string | null;
            /**
             * On Hold Expire Duration
             * @description on_hold_expire_duration can be 0 or greater in seconds
             */
            on_hold_expire_duration?: number | null;
            /** On Hold Timeout */
            on_hold_timeout?: string | number | null;
            /** Group Ids */
            group_ids?: number[] | null;
            /** Auto Delete In Days */
            auto_delete_in_days?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            next_plan?: components["schemas"]["NextPlanModel"] | null;
            status?: components["schemas"]["UserStatus"] | null;
        };
        /** UserNotificationEnable */
        UserNotificationEnable: {
            /**
             * Create
             * @default true
             */
            create: boolean;
            /**
             * Modify
             * @default true
             */
            modify: boolean;
            /**
             * Delete
             * @default true
             */
            delete: boolean;
            /**
             * Status Change
             * @default true
             */
            status_change: boolean;
            /**
             * Reset Data Usage
             * @default true
             */
            reset_data_usage: boolean;
            /**
             * Data Reset By Next
             * @default true
             */
            data_reset_by_next: boolean;
            /**
             * Subscription Revoked
             * @default true
             */
            subscription_revoked: boolean;
        };
        /** UserResponse */
        UserResponse: {
            proxy_settings?: components["schemas"]["ProxyTable"];
            /** Expire */
            expire?: string | number | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | null;
            /** Note */
            note?: string | null;
            /**
             * On Hold Expire Duration
             * @description on_hold_expire_duration can be 0 or greater in seconds
             */
            on_hold_expire_duration?: number | null;
            /** On Hold Timeout */
            on_hold_timeout?: string | number | null;
            /** Group Ids */
            group_ids?: number[] | null;
            /** Auto Delete In Days */
            auto_delete_in_days?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            next_plan?: components["schemas"]["NextPlanModel"] | null;
            /** Id */
            id: number;
            /** Username */
            username: string;
            status: components["schemas"]["UserStatus"];
            /** Used Traffic */
            used_traffic: number;
            /**
             * Lifetime Used Traffic
             * @default 0
             */
            lifetime_used_traffic: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Edit At */
            edit_at?: string | null;
            /** Online At */
            online_at?: string | null;
            /**
             * Subscription Url
             * @default
             */
            subscription_url: string;
            admin?: components["schemas"]["AdminBase"] | null;
        };
        /**
         * UserSimple
         * @description Lightweight user model with only id and username for performance.
         */
        UserSimple: {
            /** Id */
            id: number;
            /** Username */
            username: string;
        };
        /**
         * UserStatus
         * @enum {string}
         */
        UserStatus: "active" | "disabled" | "limited" | "expired" | "on_hold";
        /**
         * UserStatusCreate
         * @enum {string}
         */
        UserStatusCreate: "active" | "on_hold";
        /** UserStatusToggle */
        UserStatusToggle: {
            /** Disabled */
            disabled: boolean;
        };
        /** UserSubscriptionUpdateChart */
        UserSubscriptionUpdateChart: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            /** Total */
            total: number;
            /** Segments */
            segments?: components["schemas"]["UserSubscriptionUpdateChartSegment"][];
            /** Stats */
            stats?: components["schemas"]["UserSubscriptionUpdateChartStat"][];
        };
        /** UserSubscriptionUpdateChartSegment */
        UserSubscriptionUpdateChartSegment: {
            /** Name */
            name: string;
            /** Count */
            count: number;
            /** Percentage */
            percentage: number;
        };
        /** UserSubscriptionUpdateChartStat */
        UserSubscriptionUpdateChartStat: {
            /**
             * Period Start
             * Format: date-time
             */
            period_start: string;
            /** Agent */
            agent: string;
            /** Count */
            count: number;
        };
        /** UserSubscriptionUpdateList */
        UserSubscriptionUpdateList: {
            /** Updates */
            updates?: components["schemas"]["UserSubscriptionUpdateSchema"][];
            /** Count */
            count: number;
        };
        /** UserSubscriptionUpdateSchema */
        UserSubscriptionUpdateSchema: {
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** User Agent */
            user_agent: string;
            /** Ip */
            ip?: string | null;
            /** Hwid */
            hwid?: string | null;
        };
        /** UserTemplateCreate */
        UserTemplateCreate: {
            /** Name */
            name?: string | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            /**
             * Expire Duration
             * @description expire_duration can be 0 or greater in seconds
             */
            expire_duration?: number | null;
            /** Username Prefix */
            username_prefix?: string | null;
            /** Username Suffix */
            username_suffix?: string | null;
            /** Group Ids */
            group_ids: number[];
            extra_settings?: components["schemas"]["ExtraSettings"] | null;
            status?: components["schemas"]["UserStatusCreate"] | null;
            /** Reset Usages */
            reset_usages?: boolean | null;
            /** On Hold Timeout */
            on_hold_timeout?: number | null;
            /** @default no_reset */
            data_limit_reset_strategy: components["schemas"]["DataLimitResetStrategy"];
            /** Is Disabled */
            is_disabled?: boolean | null;
        };
        /** UserTemplateModify */
        UserTemplateModify: {
            /** Name */
            name?: string | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            /**
             * Expire Duration
             * @description expire_duration can be 0 or greater in seconds
             */
            expire_duration?: number | null;
            /** Username Prefix */
            username_prefix?: string | null;
            /** Username Suffix */
            username_suffix?: string | null;
            /** Group Ids */
            group_ids?: number[] | null;
            extra_settings?: components["schemas"]["ExtraSettings"] | null;
            status?: components["schemas"]["UserStatusCreate"] | null;
            /** Reset Usages */
            reset_usages?: boolean | null;
            /** On Hold Timeout */
            on_hold_timeout?: number | null;
            /** @default no_reset */
            data_limit_reset_strategy: components["schemas"]["DataLimitResetStrategy"];
            /** Is Disabled */
            is_disabled?: boolean | null;
        };
        /** UserTemplateResponse */
        UserTemplateResponse: {
            /** Name */
            name?: string | null;
            /**
             * Data Limit
             * @description data_limit can be 0 or greater
             */
            data_limit?: number | null;
            /** Hwid Limit */
            hwid_limit?: number | null;
            /**
             * Expire Duration
             * @description expire_duration can be 0 or greater in seconds
             */
            expire_duration?: number | null;
            /** Username Prefix */
            username_prefix?: string | null;
            /** Username Suffix */
            username_suffix?: string | null;
            /** Group Ids */
            group_ids: number[];
            extra_settings?: components["schemas"]["ExtraSettings"] | null;
            status?: components["schemas"]["UserStatusCreate"] | null;
            /** Reset Usages */
            reset_usages?: boolean | null;
            /** On Hold Timeout */
            on_hold_timeout?: number | null;
            /** @default no_reset */
            data_limit_reset_strategy: components["schemas"]["DataLimitResetStrategy"];
            /** Is Disabled */
            is_disabled?: boolean | null;
            /** Id */
            id: number;
        };
        /**
         * UserTemplateSimple
         * @description Lightweight user template model with only id and name for performance.
         */
        UserTemplateSimple: {
            /** Id */
            id: number;
            /** Name */
            name?: string | null;
        };
        /**
         * UserTemplatesSimpleResponse
         * @description Response model for lightweight user template list.
         */
        UserTemplatesSimpleResponse: {
            /** Templates */
            templates: components["schemas"]["UserTemplateSimple"][];
            /** Total */
            total: number;
        };
        /** UserUsageStat */
        UserUsageStat: {
            /**
             * Period Start
             * Format: date-time
             */
            period_start: string;
            /** Total Traffic */
            total_traffic: number;
        };
        /** UserUsageStatsList */
        UserUsageStatsList: {
            period?: components["schemas"]["Period"] | null;
            /**
             * Start
             * Format: date-time
             */
            start: string;
            /**
             * End
             * Format: date-time
             */
            end: string;
            /** Stats */
            stats: {
                [key: string]: components["schemas"]["UserUsageStat"][];
            };
        };
        /**
         * UsernameGenerationStrategy
         * @enum {string}
         */
        UsernameGenerationStrategy: "random" | "sequence";
        /** UsersPermissions */
        UsersPermissions: {
            /** Create */
            create?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read */
            read?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Read Simple */
            read_simple?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Update */
            update?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Delete */
            delete?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Reset Usage */
            reset_usage?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Revoke Sub */
            revoke_sub?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Set Owner */
            set_owner?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
            /** Activate Next Plan */
            activate_next_plan?: boolean | {
                [key: string]: components["schemas"]["PermissionScope"] | number;
            } | null;
        };
        /** UsersResponse */
        UsersResponse: {
            /** Users */
            users: components["schemas"]["UserListItem"][];
            /** Total */
            total: number;
        };
        /**
         * UsersSimpleResponse
         * @description Response model for lightweight user list.
         */
        UsersSimpleResponse: {
            /** Users */
            users: components["schemas"]["UserSimple"][];
            /** Total */
            total: number;
        };
        /** VMessSettings */
        VMessSettings: {
            /**
             * Id
             * Format: uuid
             */
            id?: string;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
            /** Input */
            input?: unknown;
            /** Context */
            ctx?: Record<string, never>;
        };
        /** VlessSettings */
        VlessSettings: {
            /**
             * Id
             * Format: uuid
             */
            id?: string;
        };
        /** WebSocketSettings */
        WebSocketSettings: {
            /** Heartbeatperiod */
            heartbeatPeriod?: number | null;
        };
        /** Webhook */
        Webhook: {
            /**
             * Enable
             * @default false
             */
            enable: boolean;
            /**
             * Webhooks
             * @default []
             */
            webhooks: components["schemas"]["WebhookInfo"][];
            /**
             * Days Left
             * @default []
             */
            days_left: number[];
            /**
             * Usage Percent
             * @default []
             */
            usage_percent: number[];
            /** Timeout */
            timeout: number;
            /** Recurrent */
            recurrent: number;
            /** Proxy Url */
            proxy_url?: string | null;
        };
        /** WebhookInfo */
        WebhookInfo: {
            /** Url */
            url: string;
            /** Secret */
            secret: string;
        };
        /**
         * WireGuardHostOverrides
         * @description Optional per-host values merged into WireGuard subscription output.
         */
        WireGuardHostOverrides: {
            /** Allowed Ips */
            allowed_ips?: string[] | null;
            /** Mtu */
            mtu?: number | null;
            /** Reserved */
            reserved?: string | null;
            /** Keepalive Seconds */
            keepalive_seconds?: number | null;
            /** Dns */
            dns?: string[] | null;
        };
        /** WireGuardSettings */
        WireGuardSettings: {
            /** Private Key */
            private_key?: string | null;
            /** Public Key */
            public_key?: string | null;
            /** Peer Ips */
            peer_ips?: string[];
        };
        /** WireGuardSubnetUsage */
        WireGuardSubnetUsage: {
            /** Subnet */
            subnet: string;
            /** Interface Tags */
            interface_tags: string[];
            /** Capacity */
            capacity: number;
            /** Used */
            used: number;
            /** Free */
            free: number;
            /** Free Ips */
            free_ips: string[];
        };
        /** WorkerHealth */
        WorkerHealth: {
            /** Status */
            status: string;
            /** Response Time Ms */
            response_time_ms?: number | null;
            /** Error */
            error?: string | null;
        };
        /** WorkersHealth */
        WorkersHealth: {
            scheduler: components["schemas"]["WorkerHealth"];
            node: components["schemas"]["WorkerHealth"];
        };
        /** XDriveHostSettings */
        XDriveHostSettings: {
            xmux?: components["schemas"]["XMuxSettings"] | null;
        };
        /**
         * XHttpModes
         * @enum {string}
         */
        XHttpModes: "auto" | "packet-up" | "stream-up" | "stream-one";
        /** XHttpSettings */
        XHttpSettings: {
            mode?: components["schemas"]["XHttpModes"] | null;
            /** No Grpc Header */
            no_grpc_header?: boolean | null;
            /** X Padding Bytes */
            x_padding_bytes?: string | null;
            /** X Padding Obfs Mode */
            x_padding_obfs_mode?: boolean | null;
            /** X Padding Key */
            x_padding_key?: string | null;
            /** X Padding Header */
            x_padding_header?: string | null;
            /** X Padding Placement */
            x_padding_placement?: string | null;
            /** X Padding Method */
            x_padding_method?: string | null;
            /** Uplink Http Method */
            uplink_http_method?: string | null;
            /** Session Placement */
            session_placement?: string | null;
            /** Session Key */
            session_key?: string | null;
            /** Session Id Table */
            session_id_table?: string | null;
            /** Session Id Length */
            session_id_length?: string | null;
            /** Seq Placement */
            seq_placement?: string | null;
            /** Seq Key */
            seq_key?: string | null;
            /** Uplink Data Placement */
            uplink_data_placement?: string | null;
            /** Uplink Data Key */
            uplink_data_key?: string | null;
            /** Uplink Chunk Size */
            uplink_chunk_size?: string | null;
            /** Sc Max Each Post Bytes */
            sc_max_each_post_bytes?: string | null;
            /** Sc Min Posts Interval Ms */
            sc_min_posts_interval_ms?: string | null;
            xmux?: components["schemas"]["XMuxSettings"] | null;
            /** Download Settings */
            download_settings?: number | null;
        };
        /** XMuxSettings */
        XMuxSettings: {
            /** Maxconcurrency */
            maxConcurrency?: string | null;
            /** Maxconnections */
            maxConnections?: string | null;
            /** Cmaxreusetimes */
            cMaxReuseTimes?: string | null;
            /** Hmaxreusablesecs */
            hMaxReusableSecs?: string | null;
            /** Hmaxrequesttimes */
            hMaxRequestTimes?: string | null;
            /** Hkeepaliveperiod */
            hKeepAlivePeriod?: number | null;
        };
        /**
         * XUDP
         * @enum {string}
         */
        XUDP: "reject" | "allow" | "skip";
        /**
         * XrayECHSettings
         * @description Xray-specific ECH settings.
         */
        XrayECHSettings: {
            /** Config List */
            config_list?: string | null;
            query_strategy?: components["schemas"]["ECHQueryStrategy"] | null;
        };
        /** XrayFragmentSettings */
        XrayFragmentSettings: {
            /** Packets */
            packets: string;
            /** Length */
            length: string;
            /** Interval */
            interval: string;
            /** Maxsplit */
            maxSplit?: string | null;
        } & {
            [key: string]: unknown;
        };
        /** XrayMuxSettings */
        "XrayMuxSettings-Input": {
            /**
             * Enabled
             * @default false
             */
            enabled: boolean;
            /** Concurrency */
            concurrency?: number | null;
            /** Xudp Concurrency */
            xudp_concurrency?: number | null;
            /** @default reject */
            xudp_proxy_udp_443: components["schemas"]["XUDP"];
        };
        /** XrayMuxSettings */
        "XrayMuxSettings-Output": {
            /**
             * Enabled
             * @default false
             */
            enabled: boolean;
            /** Concurrency */
            concurrency?: number | null;
            /** Xudpconcurrency */
            xudpConcurrency?: number | null;
            /** @default reject */
            xudpProxyUDP443: components["schemas"]["XUDP"];
        };
        /** XrayNoiseSettings */
        XrayNoiseSettings: {
            /** Type */
            type: string;
            /** Packet */
            packet?: string | number[] | null;
            /** Delay */
            delay?: string | number | null;
            /**
             * Apply To
             * @default ip
             */
            apply_to: string;
            /** Rand */
            rand?: number | string | null;
        } & {
            [key: string]: unknown;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    base: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
        };
    };
    health: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    admin_token: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-www-form-urlencoded": components["schemas"]["Body_admin_token"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    admin_mini_app_token: {
        parameters: {
            query?: never;
            header: {
                "x-telegram-authorization": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_current_admin: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    create_admin: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminCreate"];
            };
        };
        responses: {
            /** @description Admin created successfully */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_admin: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_admin: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_admin_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_admin_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_admin_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_admin_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_admins: {
        parameters: {
            query?: {
                ids?: number[] | null;
                usernames?: string[] | null;
                username?: string | null;
                offset?: number | null;
                limit?: number | null;
                sort?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminsResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_admins_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                usernames?: string[] | null;
                search?: string | null;
                offset?: number | null;
                limit?: number | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminsSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_admin_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_admin_usage_by_username: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_admin_usage_by_id: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    disable_all_active_users: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    disable_all_active_users_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    disable_all_active_users_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    activate_all_disabled_users: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    activate_all_disabled_users_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    activate_all_disabled_users_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_all_users: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_all_users_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_all_users_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_admin_usage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_admin_usage_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_admin_usage_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_admins: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveAdminsResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_reset_admins_usage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_admins: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_admins: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_all_active_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_activate_all_disabled_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_remove_all_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAdminSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkAdminsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_api_key: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["APIKeyCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["APIKeyCreateResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_api_keys: {
        parameters: {
            query?: {
                offset?: number;
                limit?: number;
                key_id?: number | null;
                name?: string | null;
                status?: components["schemas"]["APIKeyStatus"] | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["APIKeysResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_api_keys: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkAPIKeySelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveAPIKeysResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_api_key: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["APIKeyResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_api_key: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_api_key: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["APIKeyUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["APIKeyResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_api_key: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["APIKeyCreateResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_roles: {
        parameters: {
            query?: {
                search?: string | null;
                offset?: number | null;
                limit?: number | null;
                sort?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminRolesResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_roles_simple: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminRolesSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    get_role: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                role_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminRoleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_role: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                role_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminRoleModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminRoleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_role: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                role_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_role: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdminRoleCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminRoleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_owner: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OwnerCreateRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Key already used or expired */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_owner: {
        parameters: {
            query: {
                /** @description One-time temp key for deleting the owner admin */
                key: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Key already used or expired */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_owner_password: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OwnerResetRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Key already used or expired */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    upgrade_owner: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OwnerUpgradeRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AdminDetails"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Key already used or expired */
            410: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_system_stats: {
        parameters: {
            query?: {
                admin_username?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SystemStats"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_system_resource_stats: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SystemResourceStats"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
        };
    };
    get_system_users_stats: {
        parameters: {
            query?: {
                admin_username?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SystemUsersStats"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_inbounds: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string[];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
        };
    };
    get_inbound_details: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InboundSummary"][];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
        };
    };
    get_wireguard_subnets: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WireGuardSubnetUsage"][];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
        };
    };
    get_workers_health: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkersHealth"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
        };
    };
    get_settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SettingsSchema"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    modify_settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SettingsSchema"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SettingsSchema"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_general_settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["General"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    create_group: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GroupCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_all_groups: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupsResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_groups_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupsSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_group: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                group_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_group: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                group_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GroupModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GroupResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_group: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                group_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_add_groups_to_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkGroup"];
            };
        };
        responses: {
            /** @description Success confirmation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_remove_users_from_groups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkGroup"];
            };
        };
        responses: {
            /** @description Success confirmation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_groups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkGroupSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveGroupsResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_groups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkGroupSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkGroupsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_groups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkGroupSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkGroupsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_core_config: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CoreCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CoreResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    scan_reality_target: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RealityScanRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RealityScanResult"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reorder_core_configs: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReorderRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_core_config: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                core_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CoreResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_core_config: {
        parameters: {
            query: {
                restart_nodes: boolean;
            };
            header?: never;
            path: {
                core_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CoreCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CoreResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_core_config: {
        parameters: {
            query?: {
                restart_nodes?: boolean;
            };
            header?: never;
            path: {
                core_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_all_cores: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CoreResponseList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_cores_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CoresSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    restart_core: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                core_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_cores: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkCoreSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveCoresResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_client_template: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientTemplateCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientTemplateResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_client_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientTemplateResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_client_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientTemplateModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientTemplateResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_client_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_client_templates: {
        parameters: {
            query?: {
                ids?: number[] | null;
                template_type?: components["schemas"]["ClientTemplateType"] | null;
                offset?: number | null;
                limit?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientTemplateResponseList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_client_templates_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                template_type?: components["schemas"]["ClientTemplateType"] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClientTemplatesSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_client_templates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkClientTemplateSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveClientTemplatesResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_host: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                host_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BaseHost"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_host: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                host_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateHost"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BaseHost"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_host: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                host_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_hosts: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BaseHost"][];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_hosts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateHost"][];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BaseHost"][];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_host: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateHost"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BaseHost"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_hosts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkHostSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveHostsResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_hosts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkHostSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkHostsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_hosts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkHostSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkHostsActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_node_settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeSettings"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    get_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_outbound_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeOutboundUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_count_metric: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                metric: components["schemas"]["UserCountMetric"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserCountMetricStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_nodes: {
        parameters: {
            query?: {
                core_id?: number | null;
                offset?: number | null;
                limit?: number | null;
                ids?: number[] | null;
                status?: components["schemas"]["NodeStatus"] | components["schemas"]["NodeStatus"][] | null;
                enabled?: boolean;
                search?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodesResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_nodes_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodesSimpleResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reconnect_all_node: {
        parameters: {
            query?: {
                core_id?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reorder_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReorderRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_node: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NodeCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_node: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_node: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NodeModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_node: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_node: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_core: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NodeCoreUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_geofiles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NodeGeoFilesUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_node_usage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reconnect_node: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    sync_node: {
        parameters: {
            query?: {
                flush_users?: boolean;
            };
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    node_logs: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_node_stats_periodic: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    realtime_node_stats: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeRealtimeStats"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    node_outbounds_latency: {
        parameters: {
            query?: {
                name?: string;
                timeout?: number | null;
            };
            header?: never;
            path: {
                node_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NodeOutboundsLatencyResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    realtime_nodes_stats: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: components["schemas"]["NodeRealtimeStats"] | null;
                    };
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
        };
    };
    user_online_ip_list_all_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserIPListAll"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_online_stats: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: number;
                    };
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_online_ip_list: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                node_id: number;
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserIPList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    clear_usage_data: {
        parameters: {
            query?: {
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                table: components["schemas"]["UsageTable"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveNodesResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkNodesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkNodesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_reset_nodes_usage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkNodesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_reconnect_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkNodesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_update_nodes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkNodeSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkNodesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_user: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_user: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_user_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_user_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_user_disabled: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserStatusToggle"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_user_disabled_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserStatusToggle"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_user_disabled_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserStatusToggle"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_user_data_usage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_user_data_usage_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_user_data_usage_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_user_subscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_user_subscription_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_user_subscription_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_users_data_usage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
        };
    };
    get_users_sub_update_chart: {
        parameters: {
            query?: {
                user_id?: number | null;
                username?: string | null;
                admin_id?: number | null;
                period?: components["schemas"]["Period"];
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserSubscriptionUpdateChart"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_owner: {
        parameters: {
            query: {
                admin_username: string;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_owner_by_username: {
        parameters: {
            query: {
                admin_username: string;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_owner_by_id: {
        parameters: {
            query: {
                admin_username: string;
            };
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    active_next_plan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    active_next_plan_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    active_next_plan_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_subscription_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
                client_type: components["schemas"]["ConfigFormat"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_sub_update_list: {
        parameters: {
            query?: {
                offset?: number;
                limit?: number;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserSubscriptionUpdateList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_sub_update_list_by_username: {
        parameters: {
            query?: {
                offset?: number;
                limit?: number;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserSubscriptionUpdateList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_sub_update_list_by_id: {
        parameters: {
            query?: {
                offset?: number;
                limit?: number;
            };
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserSubscriptionUpdateList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_users: {
        parameters: {
            query?: {
                offset?: number | null;
                limit?: number | null;
                ids?: number[] | null;
                username?: string[] | null;
                usernames?: string[] | null;
                admin?: string[] | null;
                admin_ids?: number[] | null;
                group?: number[] | null;
                no_group?: boolean;
                search?: string | null;
                status?: components["schemas"]["UserStatus"] | components["schemas"]["UserStatus"][] | null;
                sort?: string | null;
                proxy_id?: string | null;
                data_limit_reset_strategy?: components["schemas"]["DataLimitResetStrategy"] | components["schemas"]["DataLimitResetStrategy"][] | null;
                data_limit_min?: number | null;
                data_limit_max?: number | null;
                expire_after?: string | null;
                expire_before?: string | null;
                online_after?: string | null;
                online_before?: string | null;
                online?: boolean;
                no_data_limit?: boolean;
                no_expire?: boolean;
                load_sub?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsersResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_users_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                usernames?: string[] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsersSimpleResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_usage_by_username: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_usage_by_id: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_users_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
                admin?: string[] | null;
                core_id?: number | null;
                group_by_admin?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_users_count_metric: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                node_id?: number | null;
                group_by_node?: boolean;
                start?: string | null;
                end?: string | null;
                admin?: string[] | null;
            };
            header?: never;
            path: {
                metric: components["schemas"]["UserCountMetric"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserCountMetricStatsList"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_expired_users: {
        parameters: {
            query?: {
                admin_username?: string | null;
                target?: "expired" | "limited" | "on_hold" | "disabled" | "inactive";
                expired_after?: string | null;
                expired_before?: string | null;
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string[];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_expired_users: {
        parameters: {
            query?: {
                admin_username?: string | null;
                target?: "expired" | "limited" | "on_hold" | "disabled" | "inactive";
                expired_after?: string | null;
                expired_before?: string | null;
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveUsersResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveUsersResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_reset_users_data_usage: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_revoke_users_subscription: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_set_owner: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersSetOwner"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_user_from_template: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateUserFromTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_create_users_from_template: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersFromTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersCreateResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Conflict Error */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conflict"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_apply_template_to_users: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersApplyTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUsersActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_with_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModifyUserByTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_with_template_by_username: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModifyUserByTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_with_template_by_id: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModifyUserByTemplate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_modify_users_expire: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUser"];
            };
        };
        responses: {
            /** @description Success confirmation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_modify_users_datalimit: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUser"];
            };
        };
        responses: {
            /** @description Success confirmation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_modify_users_proxy_settings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUsersProxy"];
            };
        };
        responses: {
            /** @description Success confirmation */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription: {
        parameters: {
            query?: never;
            header?: {
                "user-agent"?: string;
                "X-HWID"?: string | null;
                "X-Device-OS"?: string | null;
                "X-Ver-OS"?: string | null;
                "X-Device-Model"?: string | null;
            };
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription_headers: {
        parameters: {
            query?: never;
            header?: {
                "user-agent"?: string;
            };
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription_info: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SubscriptionUserResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription_raw: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription_apps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Application"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_sub_user_usage: {
        parameters: {
            query?: {
                period?: components["schemas"]["Period"];
                start?: string | null;
                end?: string | null;
            };
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserUsageStatsList"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    user_subscription_with_client_type: {
        parameters: {
            query?: never;
            header?: {
                "X-HWID"?: string | null;
                "X-Device-OS"?: string | null;
                "X-Ver-OS"?: string | null;
                "X-Device-Model"?: string | null;
            };
            path: {
                token: string;
                client_type: components["schemas"]["ConfigFormat"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_user_template: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserTemplateCreate"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserTemplateResponse"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserTemplateResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    modify_user_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserTemplateModify"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserTemplateResponse"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    remove_user_template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                template_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_templates: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserTemplateResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_templates_simple: {
        parameters: {
            query?: {
                ids?: number[] | null;
                offset?: number | null;
                limit?: number | null;
                search?: string | null;
                sort?: string | null;
                all?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserTemplatesSimpleResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_user_templates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUserTemplateSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RemoveUserTemplatesResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_disable_user_templates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUserTemplateSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUserTemplatesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_enable_user_templates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BulkUserTemplateSelection"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BulkUserTemplatesActionResponse"];
                };
            };
            /** @description BadRequest Error */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPException"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_user_hwids: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserHWIDListResponse"];
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_user_hwid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
                hwid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_user_hwids: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Unauthorized Error */
            401: {
                headers: {
                    /** @description Authentication type */
                    "WWW-Authenticate"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Unauthorized"];
                };
            };
            /** @description Forbidden Error */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Forbidden"];
                };
            };
            /** @description NotFound Error */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotFound"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_passkeys: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PasskeyInfo"][];
                };
            };
        };
    };
    list_admin_passkeys: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PasskeyInfo"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_admin_passkey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
                passkey_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_passkey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                passkey_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    passkey_login_options: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasskeyOptionsRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    passkey_login_verify: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasskeyAuthenticationRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Token"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    passkey_register_options: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    passkey_register_verify: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasskeyRegistrationRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    admin_passkey_register_options: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    admin_passkey_register_verify: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                admin_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PasskeyRegistrationRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
