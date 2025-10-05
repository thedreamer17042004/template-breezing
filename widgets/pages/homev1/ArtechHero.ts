import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Hero Section",
    __widgetDesc: "Hero section with title, description and call-to-action button",
    __description: "Description",
    __descriptionDesc: "Detailed description text",
    __buttonText: "Button Text",
    __buttonTextDesc: "Text for the call-to-action button",
    __buttonLink: "Button Link",
    __buttonLinkDesc: "URL or route for the button",
    __backgroundImage: "Background Image",
    __backgroundImageDesc: "URL of the background image",
    __textColor: "Text Color",
    __textColorDesc: "Color of the text (hex code)"
  },
  vi: {
    __widgetName: "Phần Hero",
    __widgetDesc: "Phần hero với tiêu đề, mô tả và nút kêu gọi hành động",
    __description: "Mô Tả",
    __descriptionDesc: "Văn bản mô tả chi tiết",
    __buttonText: "Văn Bản Nút",
    __buttonTextDesc: "Văn bản cho nút kêu gọi hành động",
    __buttonLink: "Liên Kết Nút",
    __buttonLinkDesc: "URL hoặc route cho nút",
    __backgroundImage: "Hình Nền",
    __backgroundImageDesc: "URL của hình nền",
    __textColor: "Màu Chữ",
    __textColorDesc: "Màu của văn bản (mã hex)"
  }
};

const ArtechHero: WidgetType = {
  key: "ArtechHero",
  name: "__widgetName",
  icon: "home",
  category: WidgetTypeCategory.Hero,
  desc: "__widgetDesc",
  accessLevel: AccessLevel.Public,
  props: [
    {
      key: "description",
      name: "__description",
      desc: "__descriptionDesc",
      inputType: WidgetPropInput.Textarea,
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
    },
    {
      key: "buttonLink",
      name: "__buttonLink",
      desc: "__buttonLinkDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    },
    {
      key: "backgroundImage",
      name: "__backgroundImage",
      desc: "__backgroundImageDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Style,
      required: false
    },
  ],
  defaultProps: JSON.stringify({
    title: "Enabling Trans-media ",
    subtitle: "Human Experienes Through Technology",
    description: "Enabling Trans-media Human Experienes Through Technology",
    buttonText: "Explore our services",
    buttonLink: "/about",
    backgroundImage: "/upload/bg.png",
  }),
  translations
};

export default ArtechHero;
