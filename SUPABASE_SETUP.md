# Supabase 详细设置指南

## 第一步：创建 Supabase 账户

### 1. 注册账户
1. 访问 https://supabase.com
2. 点击 **Start your project** 或 **Sign Up**
3. 可以使用 GitHub 账号直接登录（推荐）
4. 完成邮箱验证

## 第二步：创建新项目

### 1. 新建项目
1. 登录后点击 **New Project**
2. 填写项目信息：
   - **Organization**: 选择或创建一个组织（如你的公司名）
   - **Project Name**: `medical-consultation`（或你喜欢的名字）
   - **Database Password**: 设置强密码（系统会自动生成，建议保存）
   - **Region**: 选择离你用户最近的地区
     - 如果是国内用户：选择 `Northeast Asia (Tokyo)` 或 `Southeast Asia (Singapore)`
     - 如果是欧美用户：选择 `East US` 或 `West Europe`
3. 点击 **Create New Project**
4. 等待 1-2 分钟项目初始化完成

## 第三步：设置数据库表结构

### 1. 打开 SQL Editor
1. 项目创建完成后，点击左侧菜单 **SQL Editor**
2. 点击 **New Query**
3. 给查询起个名字：`initial_schema`

### 2. 执行建表 SQL

复制粘贴以下 SQL 代码：

```sql
-- 启用 RLS (Row Level Security)
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- 创建 patients 表
CREATE TABLE IF NOT EXISTS patients (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INTEGER NOT NULL CHECK (age > 0 AND age <= 120),
    country VARCHAR(100) NOT NULL,
    disease VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    whatsapp VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'contacted', 'closed'))
);

-- 创建 uploads 表
CREATE TABLE IF NOT EXISTS uploads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    file_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引提高查询速度
CREATE INDEX idx_patients_created_at ON patients(created_at DESC);
CREATE INDEX idx_patients_whatsapp ON patients(whatsapp);
CREATE INDEX idx_patients_status ON patients(status);
CREATE INDEX idx_uploads_patient_id ON uploads(patient_id);

-- 启用 RLS
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE uploads ENABLE ROW LEVEL SECURITY;

-- 创建插入策略（允许匿名用户提交表单）
CREATE POLICY "Allow public insert on patients" ON patients
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Allow public insert on uploads" ON uploads
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- 查看表结构（可选，用于验证）
SELECT * FROM information_schema.tables WHERE table_schema = 'public';
```

4. 点击 **Run** 执行 SQL
5. 等待执行完成，确认没有错误

## 第四步：配置文件存储

### 1. 创建存储桶
1. 点击左侧菜单 **Storage**
2. 点击 **New Bucket**
3. 填写信息：
   - **Name**: `medical-files`
   - **Public**: **不要勾选**（保持私有，通过 API 访问）
4. 点击 **Save**

### 2. 设置存储策略
1. 进入刚创建的 `medical-files` bucket
2. 点击 **Policies** 标签
3. 点击 **New Policy**
4. 选择 **For full customization** → **Get started**
5. 填写策略：
   - **Policy Name**: `Allow public uploads`
   - **Allowed Operation**: `INSERT` (仅上传)
   - **Target**: `medical-files`
   - **Definition**: `true` (允许所有人上传)
6. 点击 **Review** → **Save Policy**

### 3. 添加第二个策略（读取文件）
1. 再次点击 **New Policy**
2. **Policy Name**: `Allow public read`
3. **Allowed Operation**: `SELECT` (读取)
4. **Target**: `medical-files`
5. **Definition**: `true`
6. 保存

## 第五步：获取环境变量

### 1. 获取 API 凭证
1. 点击左侧菜单 **Project Settings**（齿轮图标）
2. 点击 **API** 标签
3. 复制以下信息：
   - **Project URL**: `https://xxxxxx.supabase.co`
   - **anon public**: `eyJhbGciOiJIUzI1NiIs...`（以 ey 开头的一长串）

### 2. 填入环境变量文件

打开项目中的 `.env.local` 文件，填入：

```env
NEXT_PUBLIC_SUPABASE_URL=https://你的项目ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
NEXT_PUBLIC_WHATSAPP_NUMBER=+8613800138000
```

**WhatsApp 号码格式要求**：
- 必须包含国家代码（如 +86 代表中国）
- 不要有空格、横线等符号
- 示例：`+8613800138000`

## 第六步：验证设置

### 1. 测试数据库连接
```bash
npm run dev
```

### 2. 测试表单提交
1. 访问 http://localhost:3000/upload
2. 填写表单并提交
3. 去 Supabase Dashboard 查看数据：
   - 点击 **Table Editor**
   - 查看 `patients` 表是否有新数据
   - 查看 `uploads` 表是否有文件记录

### 3. 常见问题排查

**问题 1：提交表单报错 "Failed to fetch"**
- 检查 `.env.local` 中的 URL 是否正确
- 确认没有多余的空格

**问题 2：文件上传失败**
- 检查 storage bucket 是否创建
- 检查 storage policies 是否设置正确
- 查看浏览器控制台具体错误信息

**问题 3：数据库插入失败**
- 检查 SQL 是否执行成功
- 查看 RLS policies 是否创建
- 确认表名和字段名正确

## 第七步：数据备份建议

### 1. 开启自动备份（推荐）
1. 进入 **Database** → **Backups**
2. 系统每天自动备份，保留 7 天

### 2. 手动导出数据
```sql
-- 导出 patients 表
SELECT * FROM patients;

-- 导出 uploads 表  
SELECT * FROM uploads;
```

## 完成检查清单

- [ ] Supabase 账户创建完成
- [ ] 新项目已创建
- [ ] SQL 建表脚本已执行
- [ ] Storage bucket 已创建
- [ ] Storage policies 已配置
- [ ] 已复制 Project URL
- [ ] 已复制 anon public key
- [ ] .env.local 文件已填写
- [ ] 本地测试提交成功
- [ ] Supabase 中能看到提交的数据

---

**遇到问题？** 检查：
1. 项目 Region 选择是否正确
2. SQL 执行是否有报错（红色提示）
3. Storage bucket 名称是否为 `medical-files`
4. 环境变量是否有多余空格

完成后就可以进行第二步：本地运行测试了！