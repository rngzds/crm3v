import React from 'react';
import { useNavigate } from 'react-router-dom';

const StatementDetails = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/complianceManager/statements');
  };
  return (
    <div data-layer="StatementDetails" className="Statementdetails" style={{width: 1512, height: 982, position: 'relative', background: 'white', overflow: 'hidden', margin: '0 auto'}}>
  <div data-layer="Sections" className="Sections" style={{width: 749, height: 897, left: 763, top: 85, position: 'absolute', overflow: 'hidden', borderRight: '1px black solid', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Alert" className="Alert" style={{alignSelf: 'stretch', height: 85, paddingRight: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex'}}>
      <div data-layer="Info container" className="InfoContainer" style={{width: 85, height: 85, position: 'relative', background: 'white', overflow: 'hidden'}}>
        <div data-svg-wrapper data-layer="Info" className="Info" style={{left: 31, top: 32, position: 'absolute'}}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_6120_14988)">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M0.914062 11.0013C0.914062 5.43229 5.42839 0.917969 10.9974 0.917969C16.5664 0.917969 21.0807 5.43229 21.0807 11.0013C21.0807 16.5703 16.5664 21.0846 10.9974 21.0846C5.42839 21.0846 0.914062 16.5703 0.914062 11.0013ZM10.9974 2.7513C6.44091 2.7513 2.7474 6.44481 2.7474 11.0013C2.7474 15.5578 6.44091 19.2513 10.9974 19.2513C15.5539 19.2513 19.2474 15.5578 19.2474 11.0013C19.2474 6.44481 15.5539 2.7513 10.9974 2.7513ZM10.0716 7.33464C10.0716 6.82837 10.482 6.41797 10.9882 6.41797H10.9974C11.5037 6.41797 11.9141 6.82837 11.9141 7.33464C11.9141 7.8409 11.5037 8.2513 10.9974 8.2513H10.9882C10.482 8.2513 10.0716 7.8409 10.0716 7.33464ZM10.9974 10.0846C11.5037 10.0846 11.9141 10.495 11.9141 11.0013V14.668C11.9141 15.1742 11.5037 15.5846 10.9974 15.5846C10.4911 15.5846 10.0807 15.1742 10.0807 14.668V11.0013C10.0807 10.495 10.4911 10.0846 10.9974 10.0846Z" fill="black"/>
          </g>
          <defs>
          <clipPath id="clip0_6120_14988">
          <rect width="22" height="22" fill="white"/>
          </clipPath>
          </defs>
          </svg>
        </div>
      </div>
      <div data-layer="Label" className="Label" style={{flex: '1 1 0', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Нажмите на обновить, чтобы получить персональные данные клиента</div>
    </div>
    <div data-layer="Input Fields List" className="InputFieldsList" style={{alignSelf: 'stretch', height: 2245, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="InputContainerToggleButton" data-state="pressed" className="Inputcontainertogglebutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="LabelDiv" className="Labeldiv" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявитель является доверенным лицом</div>
        </div>
        <div data-layer="Switch container" className="SwitchContainer" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="tui-switches" className="TuiSwitches" style={{left: 26, top: 35, position: 'absolute'}}>
            <svg width="32" height="16" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="16" rx="8" fill="black"/>
            <circle cx="24" cy="8" r="6" fill="white"/>
            </svg>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>ИИН</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>940 218 300 972</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Номер телефона</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>+7 707 759 10 10</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="Bank" className="Bank" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute'}}>
            <div data-svg-wrapper data-layer="icon" className="Icon" style={{left: 1.50, top: 1.50, position: 'absolute'}}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.70187 3.03341L1.45312 5.68291L1.52473 6.66155L1.59634 7.66406H10.07H18.5436L18.6152 6.66155L18.6868 5.68291L14.6051 3.15276C12.3614 1.74446 10.4041 0.550997 10.237 0.503258C10.0938 0.431651 8.04106 1.57738 5.70187 3.03341ZM11.1202 3.60627C12.2659 4.77587 11.2634 6.63768 9.68805 6.25577C7.92172 5.80225 8.25589 3.24823 10.07 3.24823C10.4519 3.24823 10.9054 3.41532 11.1202 3.60627Z" fill="black"/>
              <path d="M3.14844 11.3622V14.2266H4.5806H6.01276V11.3622V8.49792H4.5806H3.14844V11.3622Z" fill="black"/>
              <path d="M8.64062 11.3622V14.2266H10.0728H11.5049V11.3622V8.49792H10.0728H8.64062V11.3622Z" fill="black"/>
              <path d="M14.1328 11.3622V14.2266H15.565H16.9971V11.3622V8.49792H15.565H14.1328V11.3622Z" fill="black"/>
              <path d="M1.88442 15.3511C1.78894 15.4227 1.71734 15.8046 1.71734 16.1626C1.71734 16.6639 1.59799 16.831 1.19221 16.9026C0.714824 16.9742 0.643216 17.1413 0.571608 18.2393L0.5 19.4805L10 19.4327L19.5 19.3611V18.1677C19.5 17.1174 19.4284 16.9742 18.9749 16.9026C18.593 16.8548 18.4259 16.64 18.3781 16.0672L18.3065 15.3033L10.1671 15.2317C5.70352 15.2079 1.9799 15.2556 1.88442 15.3511Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Смс код</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>9843</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="Verifi" className="Verifi" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="icon" className="Icon" style={{left: 3, top: 1.29, position: 'absolute'}}>
              <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.842389 0.356661C0.569158 0.447737 0.36044 0.603327 0.223825 0.812044C-0.0228415 1.18015 -0.00386717 0.516045 0.00372257 10.0753L0.0151072 18.7845L0.113774 18.9971C0.239004 19.2665 0.443927 19.4714 0.713363 19.5966L0.925876 19.6953H6.06792H11.21L11.4225 19.5966C11.6919 19.4714 11.8968 19.2665 12.0221 18.9971L12.1207 18.7845L12.1321 16.8188L12.1435 14.8569H11.5325H10.9254V15.464V16.0712H6.06792H1.21049V9.39224V2.71327H6.06792H10.9254V3.32045V3.92763H11.5325H12.1435L12.1321 2.56907L12.1207 1.2143L12.0221 1.00179C11.8968 0.732353 11.6919 0.52743 11.4225 0.402199L11.21 0.303532L6.12485 0.295942C1.30916 0.288353 1.02834 0.288353 0.842389 0.356661Z" fill="black"/>
              <path d="M8.12751 5.21515C7.85428 5.30623 7.64556 5.46182 7.50895 5.66674C7.27746 6.01587 7.28125 5.97413 7.28125 8.77474C7.28125 10.5887 7.29264 11.3856 7.32679 11.5108C7.42925 11.9283 7.78218 12.2812 8.19961 12.3837C8.30207 12.4102 8.66638 12.4292 9.04207 12.4292H9.70997V13.0895C9.70997 13.8333 9.74033 13.9547 9.95284 14.1179C10.1122 14.2394 10.302 14.2735 10.4879 14.2128C10.5676 14.1862 11.152 13.7764 11.7896 13.2982L12.9508 12.4292H14.4232C15.4137 12.4292 15.9601 12.414 16.0778 12.3837C16.4952 12.2812 16.8481 11.9283 16.9506 11.5108C17.0151 11.2604 17.0151 6.31187 16.9506 6.06141C16.8481 5.64397 16.4952 5.29105 16.0778 5.18859C15.9487 5.15444 14.8596 5.14305 12.1121 5.14305C8.56771 5.14685 8.31346 5.15064 8.12751 5.21515ZM10.6056 8.25105C10.8143 8.34592 10.9319 8.54325 10.9319 8.78613C10.9319 9.029 10.8143 9.22633 10.6056 9.3212C10.4044 9.41228 10.264 9.41228 10.0743 9.31741C9.85797 9.21115 9.77448 9.07833 9.75551 8.82407C9.74033 8.56223 9.82761 8.38387 10.0363 8.26623C10.2147 8.15997 10.4006 8.15618 10.6056 8.25105ZM14.2486 8.25105C14.4574 8.34592 14.575 8.54325 14.575 8.78613C14.575 9.029 14.4574 9.22633 14.2486 9.3212C14.0475 9.41228 13.9071 9.41228 13.7174 9.31741C13.5086 9.21495 13.4176 9.07833 13.3986 8.84305C13.3758 8.5812 13.4669 8.39525 13.6718 8.27382C13.8578 8.15997 14.0361 8.15618 14.2486 8.25105Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Фамилия</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Иванов</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Имя</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Иван</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Отчество</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Иванович</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Дата рождения</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>18.02.1994</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="Calendar" className="Calendar" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33594 0.917969C7.8422 0.917969 8.2526 1.32837 8.2526 1.83464V2.7513H13.7526V1.83464C13.7526 1.32837 14.163 0.917969 14.6693 0.917969C15.1755 0.917969 15.5859 1.32837 15.5859 1.83464V2.7513H17.4193C18.1486 2.7513 18.8481 3.04103 19.3638 3.55676C19.8795 4.07248 20.1693 4.77196 20.1693 5.5013V18.3346C20.1693 19.064 19.8795 19.7635 19.3638 20.2792C18.8481 20.7949 18.1486 21.0846 17.4193 21.0846H4.58594C3.85659 21.0846 3.15712 20.7949 2.64139 20.2792C2.12567 19.7635 1.83594 19.064 1.83594 18.3346V5.5013C1.83594 4.77196 2.12567 4.07248 2.64139 3.55676C3.15712 3.04103 3.85659 2.7513 4.58594 2.7513H6.41927V1.83464C6.41927 1.32837 6.82968 0.917969 7.33594 0.917969ZM6.41927 4.58464H4.58594C4.34282 4.58464 4.10966 4.68121 3.93776 4.85312C3.76585 5.02503 3.66927 5.25819 3.66927 5.5013V8.2513H18.3359V5.5013C18.3359 5.25819 18.2394 5.02503 18.0675 4.85312C17.8955 4.68121 17.6624 4.58464 17.4193 4.58464H15.5859V5.5013C15.5859 6.00756 15.1755 6.41797 14.6693 6.41797C14.163 6.41797 13.7526 6.00756 13.7526 5.5013V4.58464H8.2526V5.5013C8.2526 6.00756 7.8422 6.41797 7.33594 6.41797C6.82968 6.41797 6.41927 6.00756 6.41927 5.5013V4.58464ZM18.3359 10.0846H3.66927V18.3346C3.66927 18.5777 3.76585 18.8109 3.93776 18.9828C4.10966 19.1547 4.34282 19.2513 4.58594 19.2513H17.4193C17.6624 19.2513 17.8955 19.1547 18.0675 18.9828C18.2394 18.8109 18.3359 18.5777 18.3359 18.3346V10.0846Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Дата выдачи</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>18.02.2020</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="Calendar" className="Calendar" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33594 0.917969C7.8422 0.917969 8.2526 1.32837 8.2526 1.83464V2.7513H13.7526V1.83464C13.7526 1.32837 14.163 0.917969 14.6693 0.917969C15.1755 0.917969 15.5859 1.32837 15.5859 1.83464V2.7513H17.4193C18.1486 2.7513 18.8481 3.04103 19.3638 3.55676C19.8795 4.07248 20.1693 4.77196 20.1693 5.5013V18.3346C20.1693 19.064 19.8795 19.7635 19.3638 20.2792C18.8481 20.7949 18.1486 21.0846 17.4193 21.0846H4.58594C3.85659 21.0846 3.15712 20.7949 2.64139 20.2792C2.12567 19.7635 1.83594 19.064 1.83594 18.3346V5.5013C1.83594 4.77196 2.12567 4.07248 2.64139 3.55676C3.15712 3.04103 3.85659 2.7513 4.58594 2.7513H6.41927V1.83464C6.41927 1.32837 6.82968 0.917969 7.33594 0.917969ZM6.41927 4.58464H4.58594C4.34282 4.58464 4.10966 4.68121 3.93776 4.85312C3.76585 5.02503 3.66927 5.25819 3.66927 5.5013V8.2513H18.3359V5.5013C18.3359 5.25819 18.2394 5.02503 18.0675 4.85312C17.8955 4.68121 17.6624 4.58464 17.4193 4.58464H15.5859V5.5013C15.5859 6.00756 15.1755 6.41797 14.6693 6.41797C14.163 6.41797 13.7526 6.00756 13.7526 5.5013V4.58464H8.2526V5.5013C8.2526 6.00756 7.8422 6.41797 7.33594 6.41797C6.82968 6.41797 6.41927 6.00756 6.41927 5.5013V4.58464ZM18.3359 10.0846H3.66927V18.3346C3.66927 18.5777 3.76585 18.8109 3.93776 18.9828C4.10966 19.1547 4.34282 19.2513 4.58594 19.2513H17.4193C17.6624 19.2513 17.8955 19.1547 18.0675 18.9828C18.2394 18.8109 18.3359 18.5777 18.3359 18.3346V10.0846Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Кем выдано</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Министерство внутренних дел Республики Казахстан</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="15" viewBox="0 0 22 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
            </svg>
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Номер документа</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>123456789</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Гражданство</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Казахстан</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Страна</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Казахстан</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Город</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Алматы</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Улица</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Абая</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Дом</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>123</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Квартира</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>1</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Доверенность</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>doc.pdf</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="visibility" className="Visibility" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute'}} />
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Номер доверенности</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>123456789</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Дата</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>01.05.2025</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="Calendar" className="Calendar" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute', overflow: 'hidden'}}>
            <div data-layer="Union" className="Union" style={{width: 18.33, height: 20.17, left: 1.84, top: 0.92, position: 'absolute', background: 'black'}} />
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Банковский счет Страхователя</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Другой</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="Chewron right" className="ChewronRight" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute'}}>
            <div data-layer="Vector 14" className="Vector14" style={{width: 8, height: 15, left: 7, top: 4, position: 'absolute', outline: '2px black solid', outlineOffset: '-1px'}} />
          </div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Счет</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>KZ12345678987654321</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Справка о наличии счета</div>
          <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>doc.pdf</div>
        </div>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-layer="visibility" className="Visibility" style={{width: 22, height: 22, left: 31, top: 32, position: 'absolute'}} />
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Наименование банка</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>АО «Bereke Bank»</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>БИК</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>12345678</div>
        </div>
      </div>
      <div data-layer="Input Field" data-state="pressed" className="InputField" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
          <div data-layer="LabelDefault" className="Labeldefault" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>БИН</div>
          <div data-layer="%Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>987 654 321 987</div>
        </div>
      </div>
    </div>
  </div>
  <div data-layer="Sections" className="Sections" style={{width: 763, height: 812, left: 0, top: 0, position: 'absolute', background: 'white', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'inline-flex'}}>
    <div data-layer="Sections" className="Sections" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="Header" data-show-indicator="false" data-type="Main" className="Header" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Back button" className="BackButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleBack}>
          <div data-svg-wrapper data-layer="Chewron left" className="ChewronLeft" style={{left: 32, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L7 10.5L15 3" stroke="black" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявление на расторжение GONS-1234BS от 20.09.2025</div>
        </div>
        <div data-layer="Progress container" className="ProgressContainer" style={{width: 85, height: 85, flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'inline-flex'}} />
      </div>
      <div data-layer="Input Fields List" className="InputFieldsList" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
        <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>История</div>
          </div>
        </div>
        <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Данные для расторжения</div>
          </div>
        </div>
        <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявитель</div>
          </div>
        </div>
        <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
          <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Документы</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div data-layer="Frame 1321316872" className="Frame1321316872" style={{width: 763, left: 0, top: 812, position: 'absolute', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Button Container" className="ButtonContainer" style={{alignSelf: 'stretch', height: 85, background: 'white', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', display: 'flex'}}>
      <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, background: 'black', overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'white', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Согласовать заявку</div>
      </div>
    </div>
    <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
      <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Отклонить</div>
    </div>
  </div>
  <div data-layer="SubHeader" data-type="OrderHeader" className="Subheader" style={{width: 749, height: 85, left: 763, top: 0, position: 'absolute', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', borderLeft: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
    <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
      <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявитель</div>
    </div>
    <div data-layer="Save button" className="SaveButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
      <div data-svg-wrapper data-layer="save" className="Save" style={{left: 32.45, top: 31.70, position: 'absolute'}}>
        <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.72764 4.53597C5.74471 4.53589 5.76177 4.53582 5.77936 4.53574C5.83678 4.5355 5.8942 4.53546 5.95162 4.53542C5.99312 4.53529 6.03462 4.53516 6.07611 4.53501C6.19034 4.53464 6.30456 4.53444 6.41879 4.53427C6.51672 4.5341 6.61466 4.53383 6.71259 4.53356C7.03532 4.53268 7.35804 4.53211 7.68077 4.53162C7.76484 4.53149 7.8489 4.53136 7.93297 4.53123C8.45519 4.53041 8.97742 4.5297 9.49964 4.52925C9.62062 4.52915 9.74159 4.52904 9.86257 4.52893C9.90767 4.52889 9.90767 4.52889 9.95368 4.52885C10.4404 4.5284 10.927 4.52731 11.4137 4.52596C11.9135 4.52459 12.4134 4.52381 12.9133 4.52362C13.1938 4.5235 13.4744 4.52311 13.755 4.52204C13.994 4.52112 14.2331 4.52076 14.4721 4.52109C14.594 4.52125 14.7158 4.52115 14.8376 4.52034C14.9495 4.51961 15.0613 4.51963 15.1731 4.52022C15.2133 4.52031 15.2535 4.52013 15.2937 4.51965C15.6786 4.51528 15.99 4.63531 16.3294 4.81171C16.3562 4.82515 16.3562 4.82515 16.3836 4.83887C16.4552 4.87535 16.5143 4.90709 16.5715 4.96431C16.589 4.95555 16.6066 4.94679 16.6246 4.93777C16.635 4.95716 16.6455 4.97655 16.6562 4.99653C16.7084 5.07695 16.7629 5.12881 16.8351 5.19186C17.0597 5.39241 17.2723 5.60515 17.4857 5.81755C17.5331 5.86462 17.5806 5.91158 17.6282 5.95841C17.897 6.22289 18.1415 6.48052 18.3496 6.7955C18.3672 6.81301 18.3847 6.83053 18.4027 6.84858C18.4262 6.89883 18.4481 6.94982 18.4691 7.00117C18.4803 7.02841 18.4915 7.05564 18.5031 7.08369C18.5602 7.2308 18.5951 7.34934 18.5955 7.50847C18.5957 7.53512 18.5957 7.53512 18.5959 7.5623C18.5962 7.62178 18.5962 7.68124 18.5961 7.74072C18.5963 7.78381 18.5965 7.82691 18.5967 7.87C18.5971 7.98839 18.5973 8.10678 18.5974 8.22518C18.5975 8.35289 18.598 8.48059 18.5984 8.6083C18.5993 8.91671 18.5997 9.22512 18.6001 9.53353C18.6003 9.67885 18.6005 9.82416 18.6008 9.96948C18.6015 10.4527 18.6022 10.9359 18.6025 11.4191C18.6025 11.4655 18.6025 11.4655 18.6025 11.5128C18.6026 11.5438 18.6026 11.5748 18.6026 11.6068C18.6026 11.6696 18.6027 11.7324 18.6027 11.7952C18.6027 11.8419 18.6027 11.8419 18.6028 11.8896C18.6031 12.3941 18.6042 12.8987 18.6057 13.4032C18.6072 13.9214 18.608 14.4397 18.6081 14.958C18.6082 15.2488 18.6086 15.5397 18.6098 15.8306C18.6107 16.0783 18.6111 16.3261 18.6106 16.5738C18.6104 16.7001 18.6105 16.8264 18.6114 16.9527C18.6122 17.0686 18.6121 17.1845 18.6114 17.3003C18.6113 17.342 18.6114 17.3837 18.612 17.4254C18.6157 17.7238 18.5681 18.0227 18.3605 18.2544C18.3482 18.2651 18.3358 18.2758 18.3231 18.2869C18.2944 18.3164 18.2944 18.3164 18.265 18.3466C18.1106 18.4976 17.9591 18.6234 17.7711 18.7311C17.724 18.7581 17.6783 18.7875 17.6331 18.8177C17.49 18.8607 17.3596 18.8784 17.2101 18.8775C17.1798 18.8776 17.1797 18.8776 17.1488 18.8777C17.0814 18.878 17.0139 18.8778 16.9465 18.8777C16.8975 18.8777 16.8486 18.8778 16.7997 18.878C16.6653 18.8782 16.531 18.8782 16.3967 18.8781C16.2518 18.878 16.1069 18.8782 15.9619 18.8784C15.6781 18.8788 15.3942 18.8788 15.1104 18.8788C14.8797 18.8787 14.649 18.8788 14.4183 18.8789C14.3691 18.8789 14.3691 18.8789 14.3188 18.8789C14.2522 18.879 14.1855 18.879 14.1188 18.879C13.5646 18.8793 13.0105 18.8793 12.4563 18.8791C12.4387 18.8791 12.4211 18.8791 12.4029 18.8791C12.3673 18.8791 12.3317 18.8791 12.296 18.8791C11.7416 18.879 11.1871 18.8792 10.6326 18.8797C10.0095 18.8802 9.38634 18.8805 8.76321 18.8804C8.43333 18.8803 8.10346 18.8804 7.77358 18.8808C7.49278 18.8811 7.21198 18.8811 6.93118 18.8808C6.7879 18.8807 6.64464 18.8806 6.50136 18.8809C6.37019 18.8812 6.23902 18.8812 6.10785 18.8808C6.06041 18.8807 6.01298 18.8808 5.96555 18.881C5.47848 18.883 5.12989 18.7458 4.76914 18.4038C4.38526 17.9989 4.30236 17.562 4.30342 17.0254C4.30332 16.9777 4.3032 16.9301 4.30306 16.8824C4.30273 16.7518 4.30274 16.6212 4.3028 16.4906C4.30281 16.3496 4.30252 16.2086 4.30227 16.0676C4.30183 15.7914 4.30168 15.5153 4.30165 15.2391C4.30163 15.0146 4.30152 14.7901 4.30135 14.5656C4.30088 13.9287 4.30064 13.2918 4.30068 12.6549C4.30068 12.6206 4.30068 12.5863 4.30068 12.5509C4.30068 12.5165 4.30069 12.4822 4.30069 12.4468C4.30071 11.89 4.3002 11.3332 4.29945 10.7764C4.29869 10.2044 4.29832 9.63243 4.29837 9.06043C4.29839 8.73942 4.29824 8.41841 4.29767 8.0974C4.29719 7.82405 4.29707 7.55071 4.29743 7.27736C4.29761 7.13799 4.29761 6.99863 4.29715 6.85926C4.29673 6.73147 4.29681 6.60368 4.29727 6.47589C4.29735 6.42986 4.29726 6.38384 4.29696 6.33782C4.2944 5.91293 4.35039 5.46337 4.6406 5.12852C4.66304 5.10936 4.68548 5.0902 4.7086 5.07046C4.73626 5.04062 4.7639 5.01076 4.79154 4.98089C5.03372 4.73924 5.38167 4.53684 5.72764 4.53597ZM6.8651 6.46469C6.77192 6.59033 6.74872 6.64694 6.74741 6.80299C6.74723 6.82008 6.74706 6.83718 6.74688 6.85479C6.74635 6.91146 6.74605 6.96814 6.74578 7.02481C6.74567 7.04418 6.74556 7.06355 6.74545 7.08351C6.7449 7.18608 6.74452 7.28864 6.74427 7.39121C6.74398 7.49699 6.74307 7.60276 6.74201 7.70854C6.74132 7.79 6.74109 7.87146 6.741 7.95293C6.74087 7.99191 6.74056 8.03089 6.74007 8.06986C6.73942 8.12456 6.73945 8.17922 6.73963 8.23392C6.73948 8.26499 6.73932 8.29606 6.73916 8.32808C6.75497 8.43348 6.79255 8.49067 6.85826 8.57361C6.92266 8.62111 6.92266 8.62111 6.99096 8.65323C7.00752 8.66254 7.02409 8.67185 7.04115 8.68145C7.10254 8.70872 7.14274 8.71282 7.20954 8.71257C7.24311 8.71264 7.24311 8.71264 7.27735 8.71271C7.3018 8.71249 7.32625 8.71227 7.35144 8.71204C7.39056 8.712 7.39056 8.712 7.43046 8.71196C7.51809 8.71181 7.60571 8.71127 7.69334 8.71074C7.75607 8.71055 7.81879 8.71038 7.88152 8.71023C8.05211 8.70976 8.22269 8.70896 8.39327 8.70808C8.49981 8.70754 8.60634 8.70711 8.71288 8.70671C8.73056 8.70665 8.74825 8.70658 8.76646 8.70652C8.80239 8.70638 8.83831 8.70625 8.87423 8.70612C9.21121 8.70487 9.54819 8.70329 9.88517 8.7016C10.1742 8.70015 10.4632 8.69899 10.7522 8.69802C11.0878 8.69691 11.4235 8.69562 11.7591 8.69406C11.795 8.69389 11.8308 8.69373 11.8666 8.69356C11.8842 8.69348 11.9018 8.6934 11.92 8.69331C12.044 8.69275 12.1681 8.69231 12.2921 8.69191C12.4592 8.69137 12.6263 8.69056 12.7934 8.68956C12.8547 8.68924 12.9161 8.689 12.9774 8.68886C13.0611 8.68865 13.1448 8.68812 13.2286 8.68751C13.2528 8.68753 13.2771 8.68754 13.3021 8.68756C13.5272 8.68572 13.5272 8.68572 13.725 8.58947C13.8191 8.46194 13.8413 8.38028 13.8431 8.22381C13.8436 8.18997 13.844 8.15612 13.8444 8.12125C13.8447 8.08423 13.845 8.0472 13.8453 8.01017C13.8454 7.99148 13.8456 7.97279 13.8457 7.95353C13.8464 7.85451 13.8469 7.7555 13.8473 7.65648C13.8477 7.5748 13.8484 7.49313 13.8495 7.41146C13.8508 7.31259 13.8514 7.21374 13.8516 7.11487C13.8518 7.07734 13.8522 7.03981 13.8529 7.00229C13.8563 6.78601 13.8553 6.61677 13.7053 6.45049C13.6073 6.35839 13.5122 6.34107 13.3806 6.34085C13.3582 6.34074 13.3358 6.34064 13.3128 6.34054C13.2883 6.34056 13.2639 6.34058 13.2387 6.34061C13.2126 6.34053 13.1865 6.34045 13.1597 6.34037C13.072 6.34014 12.9844 6.3401 12.8968 6.34006C12.8341 6.33994 12.7713 6.3398 12.7086 6.33966C12.5202 6.33927 12.3318 6.33911 12.1435 6.33898C12.0547 6.33892 11.966 6.33882 11.8772 6.33872C11.5822 6.33839 11.2872 6.33812 10.9922 6.33803C10.9638 6.33802 10.9638 6.33802 10.9349 6.33801C10.916 6.33801 10.8971 6.338 10.8776 6.33799C10.8393 6.33798 10.8009 6.33797 10.7626 6.33796C10.7436 6.33795 10.7245 6.33795 10.7049 6.33794C10.3968 6.33784 10.0886 6.33737 9.78043 6.33676C9.46394 6.33613 9.14746 6.33579 8.83098 6.33576C8.65332 6.33574 8.47566 6.33558 8.298 6.33511C8.13091 6.33467 7.96381 6.33461 7.79671 6.33484C7.73538 6.33486 7.67405 6.33475 7.61271 6.33449C7.52899 6.33415 7.44528 6.3343 7.36155 6.33458C7.33728 6.33437 7.313 6.33415 7.288 6.33393C7.127 6.33518 6.99069 6.35403 6.8651 6.46469ZM9.656 11.8561C9.62561 11.8842 9.59449 11.9116 9.56316 11.9387C9.06969 12.386 8.86862 13.0751 8.81624 13.7147C8.79088 14.4113 9.04076 15.0619 9.49226 15.5865C9.59016 15.6887 9.69459 15.7823 9.80409 15.8718C9.82667 15.8913 9.82667 15.8913 9.8497 15.9112C10.1105 16.124 10.4357 16.2507 10.754 16.3493C10.8391 16.3761 10.8391 16.3761 10.9051 16.4045C11.0892 16.4726 11.2892 16.4606 11.4827 16.4607C11.511 16.461 11.5394 16.4613 11.5686 16.4617C11.7557 16.462 11.9302 16.4428 12.113 16.4026C12.113 16.3851 12.113 16.3676 12.113 16.3495C12.1409 16.3479 12.1688 16.3462 12.1976 16.3446C12.5852 16.2942 12.9727 16.0604 13.2499 15.794C13.2983 15.7477 13.347 15.7081 13.4001 15.6678C13.5481 15.5423 13.651 15.3682 13.7584 15.2084C13.7815 15.1751 13.7815 15.1751 13.8052 15.1411C14.1643 14.5914 14.2144 13.8743 14.1034 13.2445C13.9704 12.6109 13.6142 12.0901 13.1215 11.6787C13.1062 11.6651 13.0909 11.6516 13.0751 11.6376C12.8003 11.4099 12.4297 11.2796 12.0864 11.201C12.0616 11.195 12.0368 11.1891 12.0113 11.1829C11.1657 11.0103 10.2812 11.2753 9.656 11.8561Z" fill="black"/>
        <path d="M19.4844 1.39062C19.5112 1.39062 19.5381 1.39062 19.5657 1.39062C19.5523 1.41746 19.5389 1.4443 19.525 1.47196C19.5116 1.44512 19.4982 1.41828 19.4844 1.39062Z" fill="black"/>
        <path d="M9.19531 18.1445C9.27664 18.1852 9.27664 18.1852 9.27664 18.1852L9.19531 18.1445Z" fill="black"/>
        <path d="M9.39844 11.4336C9.47977 11.4743 9.47977 11.4743 9.47977 11.4743L9.39844 11.4336Z" fill="black"/>
        <path d="M4.60156 3.58594C4.68289 3.6266 4.68289 3.6266 4.68289 3.6266L4.60156 3.58594Z" fill="black"/>
        </svg>
      </div>
    </div>
  </div>
    </div>
  );
};

export default StatementDetails;