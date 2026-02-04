namespace Pms.Api.Domain;

public class Objective
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int Weight { get; set; }
    public int Progress { get; set; }
    public string Status { get; set; } = "Draft";
    public string? Comments { get; set; }

    public bool IsValid()
    {
        if (Weight < 1 || Weight > 100) return false;
        if (string.IsNullOrWhiteSpace(Title)) return false;
        return true;
    }
}