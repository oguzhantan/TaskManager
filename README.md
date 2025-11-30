# 🚀 Task Manager Project

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 💡 Proje Hakkında
Task Manager, kullanıcıların görevlerini oluşturup yönetebileceği, güncelleyebileceği ve takip edebileceği modern bir **Fullstack** uygulamadır.  

Bu proje, **backend** ve **frontend** olmak üzere iki ana katmandan oluşmaktadır.

---

## 🏗️ Kullanılan Teknolojiler

| Katman    | Teknoloji / Kütüphane    |
|-----------|-------------------------|
| Backend   | .NET 8, C#, EF Core, SQLite, xUnit, Moq |
| Frontend  | React 18, TypeScript, Vite, React Context, DnD Kit, Axios |

---

Projeyi çalıştırmak için, `backend/` ve `frontend/` dizinlerine gidip ilgili paketleri kurun ve çalıştırın:

**Backend (.NET 8 WebAPI)**  
```bash
cd backend
dotnet restore
dotnet build
dotnet run
```
**Frontend (React + Vite)**  
```bash
cd frontend
npm install
npm run dev
```
Backend varsayılan olarak https://localhost:5001 veya http://localhost:5000 üzerinde çalışacaktır.
Frontend uygulaması ise genellikle http://localhost:5173 adresinde çalışır.

Böylece kullanıcılar **doğrudan projeyi nasıl ayağa kaldıracaklarını** görebilirler.  

İstersen ben bunu **ReadME’nin tamamıyla birleştirip güncel markdown hâline getirebilirim**, frontend ve backend komutlarını tek yerde toplarız. Bunu yapayım mı?

---

## 📂 Proje Yapısı

```text
project-root/
├─ backend/        # .NET 8 WebAPI projesi
│  ├─ Application/
│  │  ├─ Services/
│  │  └─ DTOs/
│  ├─ Domain/
│  │  ├─ Entities/
│  │  └─ Interfaces/
│  ├─ Infrastructure/
│  │  ├─ Data/
│  │  ├─ Migrations/
│  │  └─ Repositories/
│  ├─ Tests/
│  │  └─ Services/TaskServiceTests.cs
│  └─ Program.cs
├─ frontend/       # React TypeScript projesi
│  ├─ src/
│  │  ├─ api/
│  │  │  └─ axiosClient.ts
│  │  ├─ components/
│  │  │  ├─ Column/
│  │  │  ├─ TaskForm/
│  │  │  │  ├─ TaskForm.tsx
│  │  │  │  ├─ TaskForm.module.css
│  │  │  │  └─ TaskForm.test.tsx
│  │  │  ├─ TaskCard/
│  │  │  ├─ SortableTask/
│  │  │  ├─ FilterBar/
│  │  │  ├─ Navbar/
│  │  │  │  └─ Navbar.tsx
│  │  │  └─ ui/
│  │  │     └─ Button/Button.module.css
│  │  ├─ context/TaskContext.tsx
│  │  ├─ dnd/dragHandlers.ts
│  │  ├─ hooks/
│  │  ├─ utils/
│  │  └─ pages/
│  │     ├─ CreateTask.tsx
│  │     ├─ UpdateTask.tsx
│  │     ├─ TaskDetail.tsx
│  │     └─ TaskList/TaskList.tsx
└─ README.md
```
## 🖥️ Frontend Ekran Görüntüleri

1. **Ana ekran (Program açılınca)**  
   ![Ana Ekran](assets/screenshots/frontend-1.png)

2. **Sürükle bırak işlemi sonrası**  
   ![Drag & Drop](assets/screenshots/frontend-2.png)

3. **Task oluşturma (Form görünümü)**  
   ![Create Task Form](assets/screenshots/frontend-3.png)

4. **Task oluşturulduktan sonra ana ekran görünümü**  
   ![After Task Created](assets/screenshots/frontend-4.png)

5. **Task güncelleme (Form görünümü)**  
   ![Update Task Form](assets/screenshots/frontend-5.png)

6. **Task güncellendikten sonra ana ekran görünümü**  
   ![After Task Updated](assets/screenshots/frontend-6.png)

7. **Sadece “To Do” filtreleme görünümü**  
   ![Filter To Do](assets/screenshots/frontend-7.png)

8. **“Done” filtreleme görünümü**  
   ![Filter Done](assets/screenshots/frontend-8.png)

9. **Task silme işlemi**  
   ![Delete Task](assets/screenshots/frontend-9.png)

10. **Farklı ekran boyutu (mobil) görünümü**  
    ![Responsive View](assets/screenshots/frontend-10.png)
