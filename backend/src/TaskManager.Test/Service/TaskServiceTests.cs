using Moq;
using TaskManager.Application.Services;
using TaskManager.Application.DTOs;
using TaskManager.Domain.Entities;
using TaskManager.Domain.Enums;
using TaskManager.Infrastructure.Repositories;
using Xunit;

namespace TaskManager.Tests.Services
{
    public class TaskServiceTests
    {
        private readonly Mock<ITaskRepository> _repoMock;
        private readonly TaskService _service;

        public TaskServiceTests()
        {
            _repoMock = new Mock<ITaskRepository>();
            _service = new TaskService(_repoMock.Object);
        }

        // ---------- CREATE ----------
        [Fact]
        public async Task CreateAsync_ShouldCreateAndReturnTask()
        {
            var dto = new TaskCreateDto
            {
                Title = "Test",
                Description = "Desc",
                DueDate = DateTime.UtcNow,
                State = TaskState.ToDo
            };

            var created = new TaskItem { Id = 1, Title = dto.Title };

            _repoMock.Setup(r => r.AddAsync(It.IsAny<TaskItem>()))
                     .ReturnsAsync(created);

            var result = await _service.CreateAsync(dto);

            Assert.Equal(created.Id, result.Id);
            _repoMock.Verify(r => r.AddAsync(It.IsAny<TaskItem>()), Times.Once);
        }

        // ---------- UPDATE ----------
        [Fact]
        public async Task UpdateAsync_ShouldReturnFalse_WhenTaskNotFound()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1))
                     .ReturnsAsync((TaskItem?)null);

            var result = await _service.UpdateAsync(1, new TaskUpdateDto());

            Assert.False(result);
            _repoMock.Verify(r => r.UpdateAsync(It.IsAny<TaskItem>()), Times.Never);
        }

        [Fact]
        public async Task UpdateAsync_ShouldUpdateAndReturnTrue_WhenTaskExists()
        {
            var existing = new TaskItem { Id = 1, Title = "Old" };

            _repoMock.Setup(r => r.GetByIdAsync(1))
                     .ReturnsAsync(existing);
            _repoMock.Setup(r => r.UpdateAsync(existing)).Returns(Task.CompletedTask);

            var dto = new TaskUpdateDto
            {
                Title = "New Title",
                Description = "New Desc",
                State = TaskState.InProgress
            };

            var result = await _service.UpdateAsync(1, dto);

            Assert.True(result);
            _repoMock.Verify(r => r.UpdateAsync(existing), Times.Once);
        }

        // ---------- DELETE ----------
        [Fact]
        public async Task DeleteAsync_ShouldReturnFalse_WhenTaskNotFound()
        {
            _repoMock.Setup(r => r.GetByIdAsync(1))
                     .ReturnsAsync((TaskItem?)null);

            var result = await _service.DeleteAsync(1);

            Assert.False(result);
            _repoMock.Verify(r => r.DeleteAsync(It.IsAny<TaskItem>()), Times.Never);
        }

        [Fact]
        public async Task DeleteAsync_ShouldDeleteAndReturnTrue()
        {
            var existing = new TaskItem { Id = 1 };

            _repoMock.Setup(r => r.GetByIdAsync(1))
                     .ReturnsAsync(existing);
            _repoMock.Setup(r => r.DeleteAsync(existing)).Returns(Task.CompletedTask);

            var result = await _service.DeleteAsync(1);

            Assert.True(result);
            _repoMock.Verify(r => r.DeleteAsync(existing), Times.Once);
        }

        // ---------- GET ALL ----------
        [Fact]
        public async Task GetAllAsync_ShouldReturnAllTasks()
        {
            var items = new List<TaskItem>
            {
                new TaskItem { Id = 1, Title = "A" },
                new TaskItem { Id = 2, Title = "B" }
            };

            _repoMock.Setup(r => r.GetAllAsync()).ReturnsAsync(items);

            var result = await _service.GetAllAsync();

            Assert.Equal(2, result.Count());
            _repoMock.Verify(r => r.GetAllAsync(), Times.Once);
        }

        // ---------- GET BY ID ----------
        [Fact]
        public async Task GetByIdAsync_ShouldReturnItem_WhenExists()
        {
            var item = new TaskItem { Id = 1, Title = "X" };

            _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(item);

            var result = await _service.GetByIdAsync(1);

            Assert.NotNull(result);
            Assert.Equal(1, result.Id);
        }

        [Fact]
        public async Task GetByIdAsync_ShouldReturnNull_WhenNotFound()
        {
            _repoMock.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((TaskItem?)null);

            var result = await _service.GetByIdAsync(99);

            Assert.Null(result);
        }
    }
}
