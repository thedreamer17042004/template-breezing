import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Header",
    __widgetDesc: "A simple website header with logo and navigation menu",
    __logoText: "Logo text",
    __logoTextDesc: "Text shown as the site logo",
    __menuItems: "Menu",
    __menuItemsDesc: "Navigation menu items (JSON array with label and link)",
    __menuItemText: "Menu label",
    __menuItemLink: "Menu link"
  },
  vi: {
    __widgetName: "Header",
    __widgetDesc: "Header đơn giản với logo và menu điều hướng",
    __logoText: "Logo",
    __logoTextDesc: "Văn bản hiển thị làm logo",
    __menuItems: "Menu",
    __menuItemsDesc: "Danh sách mục điều hướng (JSON gồm label và link)",
    __menuItemText: "Nhãn menu",
    __menuItemLink: "Liên kết menu"
  }
};

const BoilerplateHeader: WidgetType = {
  key: "BoilerplateHeader",
  name: "__widgetName",
  icon: "menu",
  category: WidgetTypeCategory.Header,
  desc: "__widgetDesc",
  accessLevel: AccessLevel.Public,
  props: [
    {
      key: "logoText",
      name: "__logoText",
      desc: "__logoTextDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: true
    },
    {
      key: "menuItems",
      name: "__menuItems",
      desc: "__menuItemsDesc",
      inputType: WidgetPropInput.Array,
      category: WidgetPropCategory.Content,
      required: true,
      props: [
        {
          key: "label",
          name: "__menuItemText",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        },
        {
          key: "link",
          name: "__menuItemLink",
          inputType: WidgetPropInput.Text,
          category: WidgetPropCategory.Content,
          required: true
        }
      ]
    }
  ],
  defaultProps: JSON.stringify({
    logoText: "MyWebsite",
    menuItems: [
      { label: "Home", link: "/" },
      { label: "About", link: "/about" },
      { label: "Services", link: "/#" },
      { label: "Contact", link: "/#" }
    ]
  }),
  translations
};

export default BoilerplateHeader;
