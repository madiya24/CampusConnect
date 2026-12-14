namespace CampusConnect.API.Authorization
{
    public static class AuthorizationPolicies
    {
        public const string RequireStudent = "RequireStudent";
        public const string RequireOrganiser = "RequireOrganiser";
        public const string RequireLecturerAdmin = "RequireLecturerAdmin";
        public const string RequireOrganiserOrAdmin = "RequireOrganiserOrAdmin";
    }
}