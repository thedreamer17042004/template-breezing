import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Breadcrumb",
    __widgetDesc: "Navigation breadcrumb for page hierarchy",
    __items: "Breadcrumb Items",
    __itemsDesc: "Array of breadcrumb items with label and href"
  },
  vi: {
    __widgetName: "Breadcrumb",
    __widgetDesc: "Điều hướng breadcrumb cho cấu trúc trang",
    __items: "Danh Sách Breadcrumb",
    __itemsDesc: "Mảng các item breadcrumb với label và href"
  }
};

const BoilerplateBreadcrumb: WidgetType = {
  key: "BoilerplateBreadcrumb",
  name: "__widgetName",
  icon: "home",
  category: WidgetTypeCategory.Navigation,
  desc: "__widgetDesc",
  accessLevel: AccessLevel.Public,
  props: [
    {
      key: "items",
      name: "__items",
      desc: "__itemsDesc",
      inputType: WidgetPropInput.Array,
      category: WidgetPropCategory.Content,
      required: false,
      props: [
        {
          key: "label",
          name: "Label",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "href",
          name: "Link",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: false
        }
      ]
    }
  ],
  defaultProps: JSON.stringify({
    items: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' }
    ]
  }),
  translations
};

export default BoilerplateBreadcrumb;
