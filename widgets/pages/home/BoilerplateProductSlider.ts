import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Product Slider",
    __widgetDesc: "Product carousel using Embla with sample products",
    __title: "Section Title",
    __titleDesc: "Main title for the product slider section",
    __buttonText: "View All Button",
    __buttonTextDesc: "Text for the view all products button"
  },
  vi: {
    __widgetName: "Slider Sản Phẩm",
    __widgetDesc: "Carousel sản phẩm sử dụng Embla với sản phẩm mẫu",
    __title: "Tiêu Đề Phần",
    __titleDesc: "Tiêu đề chính cho phần slider sản phẩm",
    __buttonText: "Nút Xem Tất Cả",
    __buttonTextDesc: "Văn bản cho nút xem tất cả sản phẩm"
  }
};

const BoilerplateProductSlider: WidgetType = {
  key: "BoilerplateProductSlider",
  name: "__widgetName",
  icon: "view_carousel",
  category: WidgetTypeCategory.General,
  desc: "__widgetDesc",
  accessLevel: AccessLevel.Public,
  props: [
    {
      key: "title",
      name: "__title",
      desc: "__titleDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    },
    {
      key: "buttonText",
      name: "__buttonText",
      desc: "__buttonTextDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    }
  ],
  defaultProps: JSON.stringify({
    title: "Featured Products",
    buttonText: "View All Products"
  }),
  translations
};

export default BoilerplateProductSlider;
