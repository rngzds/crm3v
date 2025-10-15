import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreateOrder = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/dsEmployee/orders');
  };

  const handleOpenSelectProductDictionary = () => {
    navigate('/dsEmployee/orders/select-product');
  };

  const handleCreateOrderAndBackToOrders = () => {
    navigate('/dsEmployee/orders');
  };
  return (
    <div data-layer="Sections" className="Sections" style={{width: 1512, height: 982, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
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
  <div data-layer="Sections" className="Sections" style={{flex: '1 1 0', alignSelf: 'stretch', background: 'white', overflow: 'hidden', borderLeft: '1px #F8E8E8 solid', borderRight: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="Header" data-show-indicator="true" data-type="Statements" className="Header" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Back button" className="BackButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleBack}>
          <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 32, top: 32, position: 'absolute'}}>
            <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clip-path="url(#clip0_6152_23381)">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.34435 6.09315C5.73488 5.70262 6.05146 5.38604 6.05146 5.38604L11.0012 10.3358L15.951 5.38604C15.951 5.38604 16.2675 5.70262 16.6581 6.09315C17.0486 6.48367 17.3652 6.80025 17.3652 6.80025L12.4154 11.75L17.3652 16.6997C17.3652 16.6997 17.0486 17.0163 16.6581 17.4069C16.2675 17.7974 15.951 18.114 15.951 18.114L11.0012 13.1642L6.05149 18.1139C6.05149 18.1139 5.73488 17.7974 5.34436 17.4069C4.95383 17.0163 4.63727 16.6997 4.63727 16.6997L9.587 11.75L4.63725 6.80025C4.63725 6.80025 4.95383 6.48367 5.34435 6.09315Z" fill="black"/>
            </g>
            <defs>
            <clipPath id="clip0_6152_23381">
            <rect width="22" height="22" fill="white" transform="translate(0 0.75)"/>
            </clipPath>
            </defs>
            </svg>
          </div>
        </div>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Создание распоряжения</div>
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
              <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33594 1.66797C7.8422 1.66797 8.2526 2.07837 8.2526 2.58464V3.5013H13.7526V2.58464C13.7526 2.07837 14.163 1.66797 14.6693 1.66797C15.1755 1.66797 15.5859 2.07837 15.5859 2.58464V3.5013H17.4193C18.1486 3.5013 18.8481 3.79103 19.3638 4.30676C19.8795 4.82248 20.1693 5.52196 20.1693 6.2513V19.0846C20.1693 19.814 19.8795 20.5135 19.3638 21.0292C18.8481 21.5449 18.1486 21.8346 17.4193 21.8346H4.58594C3.85659 21.8346 3.15712 21.5449 2.64139 21.0292C2.12567 20.5135 1.83594 19.814 1.83594 19.0846V6.2513C1.83594 5.52196 2.12567 4.82248 2.64139 4.30676C3.15712 3.79103 3.85659 3.5013 4.58594 3.5013H6.41927V2.58464C6.41927 2.07837 6.82968 1.66797 7.33594 1.66797ZM6.41927 5.33464H4.58594C4.34282 5.33464 4.10966 5.43121 3.93776 5.60312C3.76585 5.77503 3.66927 6.00819 3.66927 6.2513V9.0013H18.3359V6.2513C18.3359 6.00819 18.2394 5.77503 18.0675 5.60312C17.8955 5.43121 17.6624 5.33464 17.4193 5.33464H15.5859V6.2513C15.5859 6.75756 15.1755 7.16797 14.6693 7.16797C14.163 7.16797 13.7526 6.75756 13.7526 6.2513V5.33464H8.2526V6.2513C8.2526 6.75756 7.8422 7.16797 7.33594 7.16797C6.82968 7.16797 6.41927 6.75756 6.41927 6.2513V5.33464ZM18.3359 10.8346H3.66927V19.0846C3.66927 19.3277 3.76585 19.5609 3.93776 19.7328C4.10966 19.9047 4.34282 20.0013 4.58594 20.0013H17.4193C17.6624 20.0013 17.8955 19.9047 18.0675 19.7328C18.2394 19.5609 18.3359 19.3277 18.3359 19.0846V10.8346Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerDictionaryButton" data-state="pressed" className="Inputcontainerdictionarybutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}} onClick={handleOpenSelectProductDictionary}>
          <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Наименование продукта</div>
            <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Не выбран</div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4.75L15 12.25L7 19.75" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, background: 'black', overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex', cursor: 'pointer'}} onClick={handleCreateOrderAndBackToOrders}>
      <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'white', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Создать новое распоряжение</div>
    </div>
  </div>
    </div>
  );
};

export default CreateOrder;