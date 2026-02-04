namespace Pms.Api.Objectives;

using Pms.Api.Data;
using Pms.Api.Domain;

public static class SubmitObjectives
{
    public static void MapEndpoint(IEndpointRouteBuilder app)
    {
        app.MapPost("/api/objectives", Handle);
    }

    public static IResult Handle(List<Objective> objectives)
    {
        if (objectives.Sum(o => o.Weight) != 100)
        {
            return Results.BadRequest("Total weight must be 100.");
        }
        
        if (objectives.Any(o => !o.IsValid()))
        {
             return Results.BadRequest("One or more objectives are invalid.");
        }

        InMemoryStore.Objectives.Clear();
        foreach(var obj in objectives)
        {
            obj.Status = "PendingApproval";
            InMemoryStore.Objectives.Add(obj);
        }

        return Results.Ok(InMemoryStore.Objectives);
    }
}
