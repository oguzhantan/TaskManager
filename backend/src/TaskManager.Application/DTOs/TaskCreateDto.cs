using TaskManager.Domain.Enums;

namespace TaskManager.Application.DTOs
{
    public class TaskCreateDto
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public TaskState State { get; set; }
        public DateTime DueDate { get; set; }
    }
}
