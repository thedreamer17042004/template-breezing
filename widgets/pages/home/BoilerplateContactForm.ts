import { 
  WidgetPropCategory, 
  WidgetPropInput, 
  WidgetTypeCategory, 
  type WidgetType, 
  AccessLevel 
} from "@breezingin/breezing-shared";

const translations = {
  en: {
    __widgetName: "Contact Form",
    __widgetDesc: "Simple contact form with API submission",
    __title: "Form Title",
    __titleDesc: "Title displayed above the form",
    __formID: "Form ID",
    __formIDDesc: "Unique identifier for the form",
    __submitButtonText: "Submit Button Text",
    __submitButtonTextDesc: "Text for the submit button",
    __successMessage: "Success Message",
    __successMessageDesc: "Message shown after successful submission"
  },
  vi: {
    __widgetName: "Form Liên Hệ",
    __widgetDesc: "Form liên hệ đơn giản với gửi API",
    __title: "Tiêu Đề Form",
    __titleDesc: "Tiêu đề hiển thị phía trên form",
    __formID: "ID Form",
    __formIDDesc: "Định danh duy nhất cho form",
    __submitButtonText: "Văn Bản Nút Gửi",
    __submitButtonTextDesc: "Văn bản cho nút gửi",
    __successMessage: "Thông Báo Thành Công",
    __successMessageDesc: "Thông báo hiển thị sau khi gửi thành công"
  }
};

const BoilerplateForm: WidgetType = {
  key: "BoilerplateForm",
  name: "__widgetName",
  icon: "contact_mail",
  category: WidgetTypeCategory.Form,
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
      key: "formID",
      name: "__formID",
      desc: "__formIDDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: true
    },
    {
      key: "submitButtonText",
      name: "__submitButtonText",
      desc: "__submitButtonTextDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    },
    {
      key: "successMessage",
      name: "__successMessage",
      desc: "__successMessageDesc",
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: false
    }
  ],
  defaultProps: JSON.stringify({
    title: "Contact Us",
    formID: "contact-form",
    submitButtonText: "Send Message",
    successMessage: "Thank you! Your message has been sent successfully."
  }),
  translations
};

export default BoilerplateForm;
