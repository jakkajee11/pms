namespace Pms.Api.Tests.Objectives;

using FluentAssertions;
using Pms.Api.Domain;
using Xunit;

public class DomainTests
{
    [Theory]
    [InlineData(0)]
    [InlineData(101)]
    public void IsValid_ShouldBeFalse_WhenWeightIsOutOfRange(int weight)
    {
        var objective = new Objective { Weight = weight };
        var result = objective.IsValid();
        result.Should().BeFalse();
    }

    [Fact]
    public void NewObjective_ShouldHaveDraftStatus()
    {
        var objective = new Objective();
        objective.Status.Should().Be("Draft");
    }
}
