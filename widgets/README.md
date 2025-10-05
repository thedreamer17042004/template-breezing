# Breezing Widget Boilerplate

Đây là bộ widget mẫu cho hệ thống Breezing, được thiết kế để freelancer có thể hiểu cấu trúc và copy ra để tạo template mới.

## Cấu trúc Widget

Mỗi widget trong Breezing bao gồm 2 file chính:

### 1. File `.ts` - Widget Type Definition
- Định nghĩa cấu trúc widget, props, và cấu hình
- Chứa thông tin về category, icon, translations
- Định nghĩa các thuộc tính có thể cấu hình

### 2. File `.vue` - Widget Component
- Chứa template, logic và styling của widget
- Nhận props từ file `.ts`
- Xử lý tương tác người dùng

## Các Widget Mẫu

### 🏠 Home Page Widgets

#### BoilerplateIntro
- **Mục đích**: Hero section với tiêu đề, mô tả và CTA button
- **Props**: title, subtitle, description, buttonText, buttonLink, backgroundImage, textColor
- **Category**: Hero
- **File**: `pages/home/BoilerplateIntro.ts` & `BoilerplateIntro.vue`

#### BoilerplateOurServices
- **Mục đích**: Hiển thị các dịch vụ công ty với icon và mô tả
- **Props**: title, subtitle, services (JSON array với title, description, icon)
- **Category**: General
- **File**: `pages/home/BoilerplateOurServices.ts` & `BoilerplateOurServices.vue`

#### BoilerplateProductSlider
- **Mục đích**: Carousel sản phẩm sử dụng Embla
- **Props**: title, buttonText
- **Category**: General
- **File**: `pages/home/BoilerplateProductSlider.ts` & `BoilerplateProductSlider.vue`

#### BoilerplateContactForm
- **Mục đích**: Form liên hệ với API submission
- **Props**: title, formID, submitButtonText, successMessage
- **Category**: Form
- **File**: `pages/home/BoilerplateContactForm.ts` & `BoilerplateContactForm.vue`

### 🔧 Shared Widgets

#### BoilerplateHeader
- **Mục đích**: Header website đơn giản với logo và menu
- **Props**: logoText, menuItems (JSON array với label, link)
- **Category**: Header
- **File**: `shared/BoilerplateHeader.ts` & `BoilerplateHeader.vue`

#### BoilerplateFooter
- **Mục đích**: Footer đơn giản với thông tin công ty và links
- **Props**: companyName, footerLinks (JSON array), copyrightText
- **Category**: Footer
- **File**: `shared/BoilerplateFooter.ts` & `BoilerplateFooter.vue`

### 📄 About Page Widgets

#### BoilerplateAbout
- **Mục đích**: Phần giới thiệu với team members và company values
- **Props**: title, subtitle, description, teamMembers, values, showTeam, showValues
- **Category**: General
- **File**: `pages/about/BoilerplateAbout.ts` & `BoilerplateAbout.vue`

## Cách Sử Dụng

### 1. Copy Widget
```bash
# Copy toàn bộ folder widget
cp -r breezing-site-boilerplate/widgets/ your-new-project/widgets/

# Hoặc copy từng widget riêng lẻ
cp breezing-site-boilerplate/widgets/pages/home/BoilerplateIntro.* your-project/widgets/
```

### 2. Đổi Tên Widget
1. Đổi tên file: `BoilerplateIntro.ts` → `YourWidgetName.ts`
2. Đổi tên component: `BoilerplateIntro` → `YourWidgetName`
3. Đổi key: `key: "BoilerplateIntro"` → `key: "YourWidgetName"`
4. Cập nhật import trong file `.vue`

### 3. Cấu Hình Widget
Chỉnh sửa các props trong file `.ts`:
```typescript
props: [
  {
    key: "yourProp",
    name: "Your Prop Name",
    desc: "Description of your prop",
    inputType: WidgetPropInput.Text,
    category: WidgetPropCategory.Content,
    required: true
  }
]
```

### 4. Sử Dụng Trong Site Config
```yaml
widgets:
  - {scopedID: w-your-widget, type: YourWidgetName}

pages:
  - 
    scopedID: 'p-home'
    widgets:
      - {scopedID: w-your-widget, type: YourWidgetName}
```

## Widget Categories

- `Header` - Header/đầu trang
- `Footer` - Footer/chân trang
- `Hero` - Hero section
- `General` - Widget chung
- `Form` - Form/biểu mẫu
- `Gallery` - Thư viện ảnh
- `Testimonial` - Đánh giá
- `CallToAction` - Nút kêu gọi hành động

## Input Types

- `Text` - Văn bản ngắn
- `Textarea` - Văn bản dài
- `Number` - Số
- `Boolean` - True/False
- `Select` - Dropdown
- `JSON` - Dữ liệu JSON
- `Color` - Màu sắc
- `Image` - Hình ảnh

## Prop Categories

- `Content` - Nội dung
- `Style` - Giao diện
- `Layout` - Bố cục
- `Behavior` - Hành vi

## Best Practices

### 1. Naming Convention
- Widget name: PascalCase (VD: `MyAwesomeWidget`)
- File name: PascalCase (VD: `MyAwesomeWidget.ts`)
- Props: camelCase (VD: `buttonText`)

### 2. Props Design
- Luôn có `defaultProps` với giá trị mặc định hợp lý
- Sử dụng `required: true` cho props bắt buộc
- Cung cấp `desc` rõ ràng cho mỗi prop

### 3. Translations
- Luôn có translations cho EN và VI
- Sử dụng key pattern: `__widgetName`, `__propName`
- Cung cấp mô tả đầy đủ

### 4. Styling
- Sử dụng SCSS với scoped styles
- Responsive design cho mobile
- Sử dụng CSS variables khi có thể
- Consistent spacing và typography

### 5. Component Structure
```vue
<script setup lang="ts">
// 1. Imports
// 2. Interface definitions
// 3. Props with defaults
// 4. Reactive data
// 5. Computed properties
// 6. Methods
// 7. Lifecycle hooks
</script>

<template>
  <!-- Semantic HTML structure -->
</template>

<style scoped lang="scss">
// Organized SCSS with comments
</style>
```

## Troubleshooting

### Widget không hiển thị
1. Kiểm tra key trong file `.ts` có đúng không
2. Kiểm tra type trong `site-config.yml`
3. Kiểm tra import trong file `.vue`

### Props không hoạt động
1. Kiểm tra tên prop có match giữa `.ts` và `.vue`
2. Kiểm tra `defaultProps` có đúng format JSON
3. Kiểm tra `inputType` có phù hợp

### Styling bị lỗi
1. Kiểm tra `scoped` trong `<style>`
2. Kiểm tra CSS selector specificity
3. Kiểm tra responsive breakpoints

## Tài Liệu Tham Khảo

- [Breezing Widget Documentation](./docs/widget-docs.md)
- [Vue 3 Composition API](https://vuejs.org/guide/composition-api/)
- [SCSS Documentation](https://sass-lang.com/documentation)
- [Breezing Shared Types](../../breezing-shared/src/schemas/)

---

**Lưu ý**: Đây là boilerplate template, hãy tùy chỉnh theo nhu cầu cụ thể của dự án.
