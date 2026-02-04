using Microsoft.AspNetCore.Http.HttpResults;

namespace Pms.Api.Objectives;

public static class CreateObjective
{
    public record Request(string Title, string Description, int Weight);
    public record Response(Guid Id, string Title, string Status);

    public static void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("/api/objectives", Handle)
           .WithTags("Objectives")
           .WithName("CreateObjective");
    }

    public static Ok<Response> Handle(Request request)
    {
        var id = Guid.NewGuid();
        return TypedResults.Ok(new Response(id, request.Title, "Draft"));
    }
}
