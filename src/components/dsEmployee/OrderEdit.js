import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderEdit = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/dsEmployee/orders/details');
  };

  const handleProductClick = () => {
    navigate('/dsEmployee/orders/select-product');
  };
  return (
    <div data-layer="Sections" className="Sections" style={{width: 1512, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
  <div data-layer="Sections" className="Sections" style={{width: 340, alignSelf: 'stretch', background: 'white', overflow: 'hidden', outline: '1px #F8E8E8 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Header" data-show-indicator="false" data-type="Main" className="Header" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
      <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
        <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Разделы</div>
      </div>
    </div>
    <div data-layer="List Section Buttons" className="ListSectionButtons" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявления</div>
        </div>
      </div>
      <div data-layer="InputContainerDictionaryButton" data-state="not_pressed" className="Inputcontainerdictionarybutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Распоряжения</div>
        </div>
      </div>
    </div>
  </div>
  <div data-layer="Sections" className="Sections" style={{flex: '1 1 0', height: 982, background: 'white', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="Header" data-show-indicator="true" data-type="Statements" className="Header" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Back button" className="BackButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleBack}>
          <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 32, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_6152_19049)">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.34435 5.34315C5.73488 4.95262 6.05146 4.63604 6.05146 4.63604L11.0012 9.58579L15.951 4.63604C15.951 4.63604 16.2675 4.95262 16.6581 5.34315C17.0486 5.73367 17.3652 6.05025 17.3652 6.05025L12.4154 11L17.3652 15.9497C17.3652 15.9497 17.0486 16.2663 16.6581 16.6569C16.2675 17.0474 15.951 17.364 15.951 17.364L11.0012 12.4142L6.05149 17.3639C6.05149 17.3639 5.73488 17.0474 5.34436 16.6569C4.95383 16.2663 4.63727 15.9497 4.63727 15.9497L9.587 11L4.63725 6.05025C4.63725 6.05025 4.95383 5.73367 5.34435 5.34315Z" fill="black"/>
            </g>
            <defs>
            <clipPath id="clip0_6152_19049">
            <rect width="22" height="22" fill="white"/>
            </clipPath>
            </defs>
            </svg>
          </div>
        </div>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Редактировать распоряжение</div>
        </div>
      </div>
      <div data-layer="List Section Buttons" className="ListSectionButtons" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
        <div data-layer="InputContainerWithoutButton" data-state="pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
            <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Номер распоряжения</div>
            <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>7734BS</div>
          </div>
        </div>
        <div data-layer="InputContainerCalendarButton" data-state="pressed" className="Inputcontainercalendarbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Дата формирования</div>
            <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>06.10.2025</div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Calendar" className="Calendar" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33594 0.917969C7.8422 0.917969 8.2526 1.32837 8.2526 1.83464V2.7513H13.7526V1.83464C13.7526 1.32837 14.163 0.917969 14.6693 0.917969C15.1755 0.917969 15.5859 1.32837 15.5859 1.83464V2.7513H17.4193C18.1486 2.7513 18.8481 3.04103 19.3638 3.55676C19.8795 4.07248 20.1693 4.77196 20.1693 5.5013V18.3346C20.1693 19.064 19.8795 19.7635 19.3638 20.2792C18.8481 20.7949 18.1486 21.0846 17.4193 21.0846H4.58594C3.85659 21.0846 3.15712 20.7949 2.64139 20.2792C2.12567 19.7635 1.83594 19.064 1.83594 18.3346V5.5013C1.83594 4.77196 2.12567 4.07248 2.64139 3.55676C3.15712 3.04103 3.85659 2.7513 4.58594 2.7513H6.41927V1.83464C6.41927 1.32837 6.82968 0.917969 7.33594 0.917969ZM6.41927 4.58464H4.58594C4.34282 4.58464 4.10966 4.68121 3.93776 4.85312C3.76585 5.02503 3.66927 5.25819 3.66927 5.5013V8.2513H18.3359V5.5013C18.3359 5.25819 18.2394 5.02503 18.0675 4.85312C17.8955 4.68121 17.6624 4.58464 17.4193 4.58464H15.5859V5.5013C15.5859 6.00756 15.1755 6.41797 14.6693 6.41797C14.163 6.41797 13.7526 6.00756 13.7526 5.5013V4.58464H8.2526V5.5013C8.2526 6.00756 7.8422 6.41797 7.33594 6.41797C6.82968 6.41797 6.41927 6.00756 6.41927 5.5013V4.58464ZM18.3359 10.0846H3.66927V18.3346C3.66927 18.5777 3.76585 18.8109 3.93776 18.9828C4.10966 19.1547 4.34282 19.2513 4.58594 19.2513H17.4193C17.6624 19.2513 17.8955 19.1547 18.0675 18.9828C18.2394 18.8109 18.3359 18.5777 18.3359 18.3346V10.0846Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerDictionaryButton" data-state="pressed" className="Inputcontainerdictionarybutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex', cursor: 'pointer'}} onClick={handleProductClick}>
          <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Наименование продукта</div>
            <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>СЖЗ Возврат АО Береке Банк</div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, background: '#E0E0E0', overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
      <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Сохранить изменения</div>
    </div>
  </div>
</div>
  );
};

export default OrderEdit;