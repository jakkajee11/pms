namespace Pms.Api.Objectives;

using Pms.Api.Data;
using Pms.Api.Domain;

public static class GetObjectives
{
    public static void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapGet("/api/objectives", Handle);
    }

    public static IResult Handle()
    {
        return Results.Ok(InMemoryStore.Objectives);
    }
}
