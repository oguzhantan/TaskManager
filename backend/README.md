# Task Manager Backend

## Açıklama
Bu proje, Task Manager uygulamasının backend tarafıdır. ASP.NET Core 8 kullanılarak geliştirilmiş olup, görevlerin CRUD işlemlerini, durum ve tarih filtrelemelerini sağlar. SQLite veri tabanı kullanılır ve servisler, repository pattern ile soyutlanmıştır.

## Teknolojiler
- .NET 8
- ASP.NET Core Web API
- Entity Framework Core (SQLite)
- xUnit + Moq (Unit Test)

## Dosya Düzeni
```text
TaskManager.Backend/
├── Application/
│ ├── DTOs/
│ ├── Services/
│ │ └── TaskService.cs
│ └── TaskMapper.cs
├── Domain/
│ ├── Entities/
│ │ └── TaskItem.cs
│ ├── Enums/
│ └── Interfaces/
│ └── ITaskService.cs
├── Infrastructure/
│ ├── Data/
│ │ ├── ApplicationDbContext.cs
│ │ ├── ApplicationDbContextFactory.cs
│ │ └── Migrations/
│ └── Repositories/
│ └── TaskRepository.cs
├── Api/
│ └── Controllers/
│ └── TaskController.cs
├── Tests/
│ └── Services/
│ └── TaskServiceTests.cs
└── Program.cs
```
## Backend Test Sonuçları

### Swagger API Testleri 
Aşağıdaki ekran görüntüleri, API uç noktalarının Swagger üzerinden test edildiğini göstermektedir.

1. **POST /tasks** – Yeni bir görev oluşturma işlemi  
![Swagger Test 1](assets/screenshots/swagger-test-1.png)

2. **GET /tasks** – Tüm görevleri listeleme  
![Swagger Test 2](assets/screenshots/swagger-test-2.png)

3. **GET /tasks/due/{date}** – Belirli bir tarihe sahip görevleri listeleme  
![Swagger Test 3](assets/screenshots/swagger-test-3.png)

4. **GET /tasks/state/{state}** – Görevleri durumlarına göre filtreleme (ToDo, InProgress, Done)  
![Swagger Test 4](assets/screenshots/swagger-test-4.png)

5. **PUT /tasks/{id}** – Mevcut bir görevi güncelleme  
![Swagger Test 5](assets/screenshots/swagger-test-5.png)

6. **DELETE /tasks/{id}** – Mevcut bir görevi silme  
![Swagger Test 6](assets/screenshots/swagger-test-6.png)


### Unit Testler
TaskService üzerinde yazılan unit testlerin çalıştığını gösteren ekran görüntüleri:

![Unit Test 1](assets/screenshots/backend-test-1.png)
![Unit Test 2](assets/screenshots/backend-test-2.png)
