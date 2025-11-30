# Task Manager Frontend

Bu proje, Task Manager uygulamasının frontend tarafını içerir. React ve TypeScript kullanılarak geliştirilmiştir ve kullanıcıların görev oluşturma, güncelleme, listeleme ve sürükle-bırak ile yönetme işlemlerini gerçekleştirmesini sağlar.  

Frontend, modern React mimarisi, component bazlı yapı ve global state yönetimi ile tasarlanmıştır. TaskForm, TaskCard, Column gibi bileşenler sayesinde kullanıcı deneyimi akıcı ve sezgiseldir.

---

## Teknolojiler

- **React 18**: Component tabanlı UI geliştirme  
- **TypeScript**: Tip güvenliği ve geliştirme deneyimi  
- **Axios**: API çağrıları için HTTP istemcisi  
- **React Context**: Global state yönetimi  
- **React DnD**: Drag & drop işlevselliği  
- **Jest & React Testing Library**: Bileşen testleri  

---

## Frontend Dosya Yapısı

```text
frontend/
├─ src/
│  ├─ api/
│  │  ├─ axiosClient.ts       # Axios yapılandırması
│  │  └─ tasks.ts             # Task API çağrıları
│  ├─ context/
│  │  └─ TaskContext.tsx      # Global task state yönetimi
│  ├─ dnd/
│  │  └─ dragHandlers.ts      # Drag & Drop handler fonksiyonları
│  ├─ hooks/                  # Özel React hook'ları
│  ├─ utils/                  # Yardımcı fonksiyonlar
│  ├─ components/
│  │  ├─ Column/
│  │  │  ├─ Column.tsx
│  │  │  └─ Column.module.css
│  │  ├─ FilterBar/
│  │  │  └─ FilterBar.tsx
│  │  ├─ SortableTask/
│  │  │  └─ SortableTask.tsx
│  │  ├─ TaskCard/
│  │  │  └─ TaskCard.tsx
│  │  ├─ TaskForm/
│  │  │  ├─ TaskForm.tsx
│  │  │  ├─ TaskForm.module.css
│  │  │  └─ TaskForm.test.tsx
│  │  ├─ ui/
│  │  │  └─ Button/
│  │  │     └─ Button.module.css
│  │  └─ Navbar/
│  │     └─ Navbar.tsx
│  ├─ pages/
│  │  ├─ CreateTask.tsx
│  │  ├─ TaskDetail.tsx
│  │  └─ UpdateTask.tsx
│  └─ TaskList/
│     ├─ TaskList.tsx
│     └─ TaskList.module.css
└─ assets/
   └─ screenshots/             # README için ekran görüntüleri
```
## Test Sonuçları

TaskForm bileşeni için yazdığımız testler başarılı bir şekilde geçti:

![TaskForm Test](assets/screenshots/taskform-test.png)