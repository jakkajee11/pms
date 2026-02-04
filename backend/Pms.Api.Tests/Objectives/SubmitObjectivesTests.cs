namespace Pms.Api.Tests.Objectives;

using System.Net;
using System.Net.Http.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc.Testing;
using Pms.Api.Domain;
using Xunit;

public class SubmitObjectivesTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public SubmitObjectivesTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task Submit_ShouldReturnOk_WhenValid()
    {
        var client = _factory.CreateClient();
        var objectives = new[]
        {
            new Objective { Title = "Obj 1", Weight = 50 },
            new Objective { Title = "Obj 2", Weight = 50 }
        };
        var response = await client.PostAsJsonAsync("/api/objectives", objectives);
        response.StatusCode.Should().Be(HttpStatusCode.OK);
    }
}
