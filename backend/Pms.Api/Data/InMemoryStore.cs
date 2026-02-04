namespace Pms.Api.Data;

using Pms.Api.Domain;

public static class InMemoryStore
{
    public static List<Objective> Objectives { get; } = new();
}
