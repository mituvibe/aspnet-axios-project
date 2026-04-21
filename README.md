# MyApi + Frontend — Hướng dẫn cài đặt

## Cấu trúc project
```
MyApi/                         ← ASP.NET Core Web API
├── Controllers/
│   └── ProductsController.cs  ← GET / POST / PUT / DELETE endpoints
├── Models/
│   └── Product.cs             ← Entity model
├── DTOs/
│   └── ProductDtos.cs         ← Request / Response DTOs
├── Data/
│   └── AppDbContext.cs        ← EF Core DbContext + seed data
├── Services/
│   ├── IProductService.cs     ← Interface
│   └── ProductService.cs      ← Triển khai business logic
├── Program.cs                 ← DI, CORS, Swagger, Middleware
├── appsettings.json           ← Connection string
└── MyApi.csproj               ← NuGet packages

frontend/
└── src/
    ├── api/
    │   ├── axiosClient.js     ← Axios instance + interceptors
    │   └── productApi.js      ← Các hàm gọi API
    └── components/
        └── ProductManager.jsx ← Demo CRUD đầy đủ
```

---

## Backend — ASP.NET Core

### 1. Cài đặt packages
```bash
cd MyApi
dotnet restore
```

### 2. Cấu hình database trong appsettings.json
```json
// SQL Server
"DefaultConnection": "Server=localhost;Database=MyApiDb;Trusted_Connection=True;TrustServerCertificate=True;"

// PostgreSQL
"DefaultConnection": "Host=localhost;Database=MyApiDb;Username=postgres;Password=yourpassword"

// MySQL
"DefaultConnection": "Server=localhost;Database=MyApiDb;User=root;Password=yourpassword;"
```

### 3. Cài EF Core Tools (chỉ cần làm 1 lần)
```bash
dotnet tool install --global dotnet-ef
```

### 4. Tạo và chạy Migration
```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### 5. Chạy API
```bash
dotnet run
# API chạy tại: http://localhost:5000
# Swagger UI:   http://localhost:5000/swagger
```

---

## Frontend — React + Axios

### 1. Cài đặt
```bash
cd frontend
npm install axios
```

### 2. Cấu hình URL trong .env
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Sử dụng
```js
import productApi from './api/productApi';

// GET tất cả sản phẩm
const products = await productApi.getAll();

// GET theo ID
const product = await productApi.getById(1);

// POST tạo mới
const created = await productApi.create({
  name: 'Laptop', description: 'Mô tả', price: 25000000, stock: 10
});

// PUT cập nhật
const updated = await productApi.update(1, {
  name: 'Laptop Pro', description: 'Mô tả mới', price: 30000000, stock: 5
});

// DELETE xóa
await productApi.delete(1);
```

---

## Lệnh EF Core thường dùng
```bash
dotnet ef migrations add <TenMigration>   # Tạo migration mới
dotnet ef migrations remove               # Xóa migration vừa tạo
dotnet ef database update                 # Áp dụng migration lên DB
dotnet ef database drop                   # Xóa toàn bộ database
dotnet ef migrations list                 # Xem danh sách migrations
```

## Đổi sang PostgreSQL
1. Mở MyApi.csproj, bỏ comment `Npgsql.EntityFrameworkCore.PostgreSQL`
2. Trong Program.cs, thay `.UseSqlServer(...)` thành `.UseNpgsql(...)`
3. Cập nhật connection string trong appsettings.json
4. Chạy lại `dotnet ef database update`
