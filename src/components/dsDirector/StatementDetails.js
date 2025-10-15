import React from 'react';
import { useNavigate } from 'react-router-dom';

const StatementDetails = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/dsDirector/orders');
  };
  return (
    <div data-layer="Statements" className="Statements" style={{width: 1512, height: 982, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
  <div data-layer="Sections Left" className="SectionsLeft" style={{width: 632, height: 982, background: 'white', overflow: 'hidden', borderLeft: '1px #F8E8E8 solid', borderRight: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Sections" className="Sections" style={{alignSelf: 'stretch', flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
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
    <div data-layer="Button Container" className="ButtonContainer" style={{width: 632, flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, background: 'black', overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'white', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Согласовать заявку</div>
      </div>
      <div data-layer="ActionButtonWithoutRounding" data-state="pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Отклонить</div>
      </div>
    </div>
  </div>
  <div data-layer="Sections Right" className="SectionsRight" style={{width: 880, alignSelf: 'stretch', background: 'white', borderRight: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flex: '1 1 0', overflow: 'visible', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="SubHeader" data-type="OrderHeader" className="Subheader" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявитель</div>
        </div>
        <div data-layer="Save button" className="SaveButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="save" className="Save" style={{left: 32.45, top: 31.70, position: 'absolute'}}>
            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.72373 4.53487C5.7408 4.5348 5.75787 4.53472 5.77545 4.53464C5.83287 4.53441 5.8903 4.53436 5.94772 4.53432C5.98921 4.5342 6.03071 4.53406 6.07221 4.53391C6.18643 4.53354 6.30066 4.53334 6.41488 4.53317C6.51282 4.533 6.61075 4.53273 6.70868 4.53246C7.03141 4.53158 7.35414 4.53101 7.67687 4.53052C7.76093 4.53039 7.845 4.53026 7.92906 4.53013C8.45129 4.52931 8.97351 4.5286 9.49573 4.52815C9.61671 4.52805 9.73769 4.52794 9.85866 4.52784C9.90377 4.5278 9.90377 4.5278 9.94978 4.52775C10.4364 4.5273 10.9231 4.52621 11.4098 4.52486C11.9096 4.52349 12.4095 4.52272 12.9094 4.52252C13.1899 4.5224 13.4705 4.52201 13.7511 4.52094C13.9901 4.52002 14.2291 4.51966 14.4682 4.51999C14.5901 4.52015 14.7119 4.52005 14.8337 4.51925C14.9456 4.51851 15.0574 4.51854 15.1692 4.51913C15.2094 4.51921 15.2496 4.51903 15.2898 4.51855C15.6747 4.51418 15.9861 4.63421 16.3255 4.81061C16.3523 4.82405 16.3523 4.82405 16.3797 4.83777C16.4513 4.87425 16.5104 4.90599 16.5676 4.96321C16.5851 4.95445 16.6027 4.94569 16.6207 4.93667C16.6311 4.95606 16.6416 4.97545 16.6523 4.99543C16.7045 5.07585 16.759 5.12771 16.8311 5.19076C17.0558 5.39131 17.2684 5.60406 17.4818 5.81645C17.5292 5.86353 17.5767 5.91048 17.6243 5.95731C17.8931 6.22179 18.1376 6.47942 18.3457 6.7944C18.3633 6.81191 18.3808 6.82943 18.3988 6.84748C18.4223 6.89773 18.4442 6.94872 18.4652 7.00008C18.4764 7.02731 18.4876 7.05454 18.4992 7.0826C18.5563 7.2297 18.5912 7.34824 18.5916 7.50738C18.5918 7.53402 18.5918 7.53402 18.592 7.5612C18.5923 7.62068 18.5923 7.68015 18.5922 7.73962C18.5924 7.78271 18.5926 7.82581 18.5928 7.8689C18.5932 7.98729 18.5934 8.10569 18.5935 8.22408C18.5936 8.35179 18.5941 8.4795 18.5945 8.6072C18.5954 8.91561 18.5958 9.22402 18.5962 9.53243C18.5964 9.67775 18.5966 9.82307 18.5969 9.96838C18.5976 10.4516 18.5983 10.9348 18.5986 11.418C18.5986 11.4644 18.5986 11.4644 18.5986 11.5117C18.5986 11.5427 18.5987 11.5737 18.5987 11.6057C18.5987 11.6685 18.5988 11.7313 18.5988 11.7941C18.5988 11.8408 18.5988 11.8408 18.5989 11.8885C18.5992 12.393 18.6003 12.8976 18.6018 13.4021C18.6033 13.9203 18.6041 14.4386 18.6042 14.9569C18.6043 15.2477 18.6047 15.5386 18.6059 15.8295C18.6068 16.0772 18.6072 16.325 18.6067 16.5727C18.6065 16.699 18.6066 16.8253 18.6074 16.9517C18.6083 17.0675 18.6082 17.1834 18.6075 17.2992C18.6073 17.3409 18.6075 17.3826 18.6081 17.4243C18.6118 17.7227 18.5642 18.0216 18.3566 18.2533C18.3443 18.264 18.3319 18.2747 18.3192 18.2858C18.2905 18.3153 18.2905 18.3153 18.2611 18.3455C18.1067 18.4965 17.9552 18.6223 17.7672 18.73C17.7201 18.757 17.6744 18.7864 17.6292 18.8166C17.4861 18.8596 17.3557 18.8773 17.2061 18.8764C17.1758 18.8765 17.1758 18.8765 17.1449 18.8767C17.0775 18.8769 17.01 18.8767 16.9426 18.8766C16.8936 18.8766 16.8447 18.8767 16.7957 18.8769C16.6614 18.8771 16.5271 18.8771 16.3928 18.877C16.2479 18.8769 16.103 18.8771 15.958 18.8773C15.6742 18.8777 15.3903 18.8777 15.1065 18.8777C14.8758 18.8776 14.6451 18.8777 14.4144 18.8778C14.3652 18.8778 14.3652 18.8778 14.3149 18.8778C14.2483 18.8779 14.1816 18.8779 14.1149 18.8779C13.5607 18.8782 13.0066 18.8782 12.4524 18.878C12.4348 18.878 12.4172 18.878 12.399 18.878C12.3634 18.878 12.3278 18.878 12.2921 18.878C11.7376 18.8779 11.1832 18.8781 10.6287 18.8786C10.0056 18.8791 9.38243 18.8794 8.7593 18.8793C8.42942 18.8792 8.09955 18.8793 7.76967 18.8797C7.48887 18.88 7.20807 18.88 6.92727 18.8797C6.784 18.8796 6.64073 18.8795 6.49746 18.8798C6.36628 18.8801 6.23511 18.8801 6.10394 18.8797C6.05651 18.8796 6.00908 18.8797 5.96164 18.8799C5.47457 18.8819 5.12599 18.7447 4.76524 18.4027C4.38135 17.9978 4.29846 17.5609 4.29951 17.0243C4.29941 16.9766 4.29929 16.929 4.29915 16.8813C4.29883 16.7507 4.29883 16.6201 4.29889 16.4895C4.29891 16.3485 4.29861 16.2075 4.29836 16.0665C4.29792 15.7903 4.29777 15.5142 4.29774 15.238C4.29772 15.0135 4.29761 14.789 4.29744 14.5645C4.29697 13.9276 4.29673 13.2907 4.29677 12.6538C4.29677 12.6195 4.29677 12.5852 4.29678 12.5498C4.29678 12.5154 4.29678 12.4811 4.29678 12.4457C4.2968 11.8889 4.2963 11.3321 4.29555 10.7753C4.29478 10.2033 4.29442 9.63133 4.29446 9.05933C4.29448 8.73832 4.29434 8.41731 4.29376 8.0963C4.29328 7.82296 4.29317 7.54961 4.29353 7.27626C4.2937 7.13689 4.2937 6.99753 4.29324 6.85816C4.29282 6.73037 4.2929 6.60258 4.29336 6.47479C4.29344 6.42877 4.29335 6.38274 4.29305 6.33672C4.29049 5.91183 4.34648 5.46227 4.63669 5.12742C4.65913 5.10826 4.68157 5.0891 4.7047 5.06936C4.73235 5.03952 4.76 5.00966 4.78763 4.97979C5.02981 4.73814 5.37776 4.53574 5.72373 4.53487ZM6.8612 6.46359C6.76801 6.58924 6.74482 6.64585 6.7435 6.80189C6.74333 6.81898 6.74315 6.83608 6.74297 6.85369C6.74245 6.91037 6.74214 6.96704 6.74187 7.02371C6.74177 7.04308 6.74166 7.06245 6.74155 7.08241C6.74099 7.18498 6.74061 7.28754 6.74037 7.39011C6.74007 7.49589 6.73916 7.60166 6.7381 7.70744C6.73741 7.7889 6.73719 7.87036 6.73709 7.95183C6.73696 7.99081 6.73666 8.02979 6.73616 8.06876C6.73551 8.12346 6.73554 8.17812 6.73573 8.23282C6.73557 8.26389 6.73541 8.29497 6.73525 8.32698C6.75106 8.43238 6.78864 8.48957 6.85435 8.57251C6.91876 8.62001 6.91876 8.62001 6.98705 8.65213C7.00361 8.66144 7.02018 8.67075 7.03725 8.68035C7.09863 8.70762 7.13883 8.71172 7.20564 8.71147C7.2392 8.71154 7.2392 8.71154 7.27344 8.71161C7.29789 8.71139 7.32234 8.71117 7.34753 8.71094C7.38665 8.7109 7.38665 8.7109 7.42656 8.71086C7.51418 8.71071 7.60181 8.71017 7.68943 8.70964C7.75216 8.70945 7.81489 8.70928 7.87761 8.70914C8.0482 8.70867 8.21878 8.70786 8.38937 8.70698C8.4959 8.70644 8.60244 8.70601 8.70897 8.70562C8.72666 8.70555 8.74434 8.70548 8.76256 8.70542C8.79848 8.70528 8.8344 8.70515 8.87033 8.70502C9.20731 8.70377 9.54429 8.70219 9.88126 8.7005C10.1703 8.69905 10.4593 8.69789 10.7483 8.69693C11.0839 8.69581 11.4196 8.69452 11.7552 8.69296C11.791 8.69279 11.8269 8.69263 11.8627 8.69246C11.8803 8.69238 11.8979 8.6923 11.9161 8.69221C12.0401 8.69165 12.1642 8.69121 12.2882 8.69082C12.4553 8.69027 12.6224 8.68947 12.7895 8.68847C12.8508 8.68814 12.9122 8.6879 12.9735 8.68776C13.0572 8.68755 13.1409 8.68703 13.2247 8.68641C13.2489 8.68643 13.2732 8.68644 13.2982 8.68646C13.5233 8.68462 13.5233 8.68462 13.7211 8.58837C13.8152 8.46084 13.8374 8.37918 13.8392 8.22272C13.8397 8.18887 13.8401 8.15503 13.8405 8.12015C13.8408 8.08313 13.8411 8.0461 13.8414 8.00908C13.8415 7.99038 13.8416 7.97169 13.8418 7.95243C13.8425 7.85341 13.843 7.7544 13.8434 7.65538C13.8438 7.5737 13.8445 7.49204 13.8456 7.41036C13.8469 7.31149 13.8475 7.21264 13.8477 7.11377C13.8479 7.07624 13.8483 7.03871 13.8489 7.00119C13.8524 6.78491 13.8514 6.61567 13.7014 6.44939C13.6034 6.35729 13.5083 6.33997 13.3767 6.33975C13.3543 6.33965 13.3319 6.33954 13.3089 6.33944C13.2844 6.33946 13.26 6.33948 13.2348 6.33951C13.2087 6.33943 13.1826 6.33935 13.1558 6.33927C13.0681 6.33904 12.9805 6.339 12.8929 6.33896C12.8301 6.33884 12.7674 6.3387 12.7047 6.33856C12.5163 6.33818 12.3279 6.33802 12.1396 6.33789C12.0508 6.33782 11.9621 6.33772 11.8733 6.33762C11.5783 6.33729 11.2833 6.33702 10.9882 6.33693C10.9599 6.33692 10.9599 6.33692 10.931 6.33691C10.9121 6.33691 10.8932 6.3369 10.8737 6.3369C10.8354 6.33688 10.797 6.33687 10.7587 6.33686C10.7397 6.33685 10.7206 6.33685 10.701 6.33684C10.3929 6.33674 10.0847 6.33627 9.77652 6.33566C9.46004 6.33503 9.14356 6.3347 8.82707 6.33467C8.64941 6.33464 8.47176 6.33448 8.2941 6.33401C8.127 6.33357 7.95991 6.33351 7.79281 6.33374C7.73147 6.33377 7.67014 6.33365 7.60881 6.33339C7.52508 6.33305 7.44137 6.33321 7.35764 6.33348C7.33337 6.33327 7.3091 6.33306 7.28409 6.33283C7.12309 6.33408 6.98678 6.35293 6.8612 6.46359ZM9.65209 11.855C9.6217 11.8831 9.59059 11.9105 9.55926 11.9376C9.06578 12.3849 8.86471 13.074 8.81233 13.7136C8.78698 14.4102 9.03685 15.0608 9.48835 15.5854C9.58625 15.6876 9.69069 15.7812 9.80018 15.8707C9.82276 15.8902 9.82276 15.8902 9.8458 15.9101C10.1066 16.1229 10.4318 16.2496 10.7501 16.3482C10.8352 16.375 10.8352 16.375 10.9012 16.4034C11.0853 16.4715 11.2853 16.4595 11.4788 16.4596C11.5071 16.4599 11.5355 16.4602 11.5647 16.4606C11.7518 16.4609 11.9263 16.4417 12.1091 16.4015C12.1091 16.384 12.1091 16.3665 12.1091 16.3484C12.137 16.3468 12.1649 16.3452 12.1937 16.3435C12.5812 16.2931 12.9687 16.0593 13.246 15.7929C13.2944 15.7466 13.3431 15.707 13.3962 15.6667C13.5442 15.5412 13.6471 15.3671 13.7545 15.2073C13.7776 15.174 13.7776 15.174 13.8012 15.14C14.1604 14.5903 14.2105 13.8732 14.0995 13.2434C13.9665 12.6098 13.6103 12.089 13.1176 11.6776C13.1023 11.664 13.087 11.6505 13.0712 11.6365C12.7964 11.4088 12.4258 11.2785 12.0825 11.1999C12.0577 11.1939 12.0329 11.188 12.0074 11.1818C11.1618 11.0092 10.2773 11.2742 9.65209 11.855Z" fill="black"/>
            <path d="M19.4805 1.39053C19.5073 1.39053 19.5341 1.39053 19.5618 1.39053C19.5484 1.41737 19.535 1.44421 19.5211 1.47186C19.5077 1.44503 19.4943 1.41819 19.4805 1.39053Z" fill="black"/>
            <path d="M9.19141 18.1447C9.27274 18.1853 9.27274 18.1853 9.27274 18.1853L9.19141 18.1447Z" fill="black"/>
            <path d="M9.39453 11.4349C9.47586 11.4756 9.47586 11.4756 9.47586 11.4756L9.39453 11.4349Z" fill="black"/>
            <path d="M4.59766 3.58647C4.67899 3.62714 4.67899 3.62714 4.67899 3.62714L4.59766 3.58647Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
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
      <div data-layer="Input Fields List" className="InputFieldsList" style={{alignSelf: 'stretch', flex: '1 1 0', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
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
                <path d="M5.70187 3.03249L1.45312 5.68199L1.52473 6.66063L1.59634 7.66315H10.07H18.5436L18.6152 6.66063L18.6868 5.68199L14.6051 3.15184C12.3614 1.74355 10.4041 0.550082 10.237 0.502343C10.0938 0.430735 8.04106 1.57646 5.70187 3.03249ZM11.1202 3.60536C12.2659 4.77496 11.2634 6.63677 9.68805 6.25486C7.92172 5.80134 8.25589 3.24732 10.07 3.24732C10.4519 3.24732 10.9054 3.4144 11.1202 3.60536Z" fill="black"/>
                <path d="M3.14844 11.3621V14.2264H4.5806H6.01276V11.3621V8.4978H4.5806H3.14844V11.3621Z" fill="black"/>
                <path d="M8.64062 11.3621V14.2264H10.0728H11.5049V11.3621V8.4978H10.0728H8.64062V11.3621Z" fill="black"/>
                <path d="M14.1289 11.3621V14.2264H15.5611H16.9932V11.3621V8.4978H15.5611H14.1289V11.3621Z" fill="black"/>
                <path d="M1.88442 15.3489C1.78894 15.4205 1.71734 15.8024 1.71734 16.1604C1.71734 16.6617 1.59799 16.8288 1.19221 16.9004C0.714824 16.972 0.643216 17.1391 0.571608 18.2371L0.5 19.4783L10 19.4305L19.5 19.3589V18.1655C19.5 17.1152 19.4284 16.972 18.9749 16.9004C18.593 16.8526 18.4259 16.6378 18.3781 16.065L18.3065 15.3011L10.1671 15.2295C5.70352 15.2057 1.9799 15.2534 1.88442 15.3489Z" fill="black"/>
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
                <path d="M0.842389 0.355989C0.569158 0.447065 0.36044 0.602655 0.223825 0.811373C-0.0228415 1.17948 -0.00386717 0.515373 0.00372257 10.0746L0.0151072 18.7839L0.113774 18.9964C0.239004 19.2658 0.443927 19.4707 0.713363 19.596L0.925876 19.6946H6.06792H11.21L11.4225 19.596C11.6919 19.4707 11.8968 19.2658 12.0221 18.9964L12.1207 18.7839L12.1321 16.8181L12.1435 14.8562H11.5325H10.9254V15.4634V16.0705H6.06792H1.21049V9.39157V2.7126H6.06792H10.9254V3.31978V3.92696H11.5325H12.1435L12.1321 2.5684L12.1207 1.21363L12.0221 1.00112C11.8968 0.731682 11.6919 0.526758 11.4225 0.401527L11.21 0.30286L6.12485 0.295271C1.30916 0.287682 1.02834 0.287682 0.842389 0.355989Z" fill="black"/>
                <path d="M8.12751 5.21399C7.85428 5.30507 7.64556 5.46066 7.50895 5.66558C7.27746 6.01471 7.28125 5.97297 7.28125 8.77358C7.28125 10.5875 7.29264 11.3845 7.32679 11.5097C7.42925 11.9271 7.78218 12.28 8.19961 12.3825C8.30207 12.4091 8.66638 12.428 9.04207 12.428H9.70997V13.0883C9.70997 13.8321 9.74033 13.9536 9.95284 14.1168C10.1122 14.2382 10.302 14.2723 10.4879 14.2116C10.5676 14.1851 11.152 13.7752 11.7896 13.2971L12.9508 12.428H14.4232C15.4137 12.428 15.9601 12.4129 16.0778 12.3825C16.4952 12.28 16.8481 11.9271 16.9506 11.5097C17.0151 11.2592 17.0151 6.31071 16.9506 6.06025C16.8481 5.64281 16.4952 5.28989 16.0778 5.18743C15.9487 5.15328 14.8596 5.14189 12.1121 5.14189C8.56771 5.14569 8.31346 5.14948 8.12751 5.21399ZM10.6056 8.24989C10.8143 8.34476 10.9319 8.54209 10.9319 8.78497C10.9319 9.02784 10.8143 9.22517 10.6056 9.32004C10.4044 9.41112 10.264 9.41112 10.0743 9.31625C9.85797 9.20999 9.77448 9.07717 9.75551 8.82292C9.74033 8.56107 9.82761 8.38271 10.0363 8.26507C10.2147 8.15881 10.4006 8.15502 10.6056 8.24989ZM14.2486 8.24989C14.4574 8.34476 14.575 8.54209 14.575 8.78497C14.575 9.02784 14.4574 9.22517 14.2486 9.32004C14.0475 9.41112 13.9071 9.41112 13.7174 9.31625C13.5086 9.21379 13.4176 9.07717 13.3986 8.84189C13.3758 8.58004 13.4669 8.39409 13.6718 8.27266C13.8578 8.15881 14.0361 8.15502 14.2486 8.24989Z" fill="black"/>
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
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33203 0.916687C7.83829 0.916687 8.2487 1.32709 8.2487 1.83335V2.75002H13.7487V1.83335C13.7487 1.32709 14.1591 0.916687 14.6654 0.916687C15.1716 0.916687 15.582 1.32709 15.582 1.83335V2.75002H17.4154C18.1447 2.75002 18.8442 3.03975 19.3599 3.55548C19.8756 4.0712 20.1654 4.77067 20.1654 5.50002V18.3334C20.1654 19.0627 19.8756 19.7622 19.3599 20.2779C18.8442 20.7936 18.1447 21.0834 17.4154 21.0834H4.58203C3.85269 21.0834 3.15321 20.7936 2.63749 20.2779C2.12176 19.7622 1.83203 19.0627 1.83203 18.3334V5.50002C1.83203 4.77067 2.12176 4.0712 2.63749 3.55548C3.15321 3.03975 3.85269 2.75002 4.58203 2.75002H6.41536V1.83335C6.41536 1.32709 6.82577 0.916687 7.33203 0.916687ZM6.41536 4.58335H4.58203C4.33892 4.58335 4.10576 4.67993 3.93385 4.85184C3.76194 5.02375 3.66536 5.2569 3.66536 5.50002V8.25002H18.332V5.50002C18.332 5.25691 18.2355 5.02375 18.0635 4.85184C17.8916 4.67993 17.6585 4.58335 17.4154 4.58335H15.582V5.50002C15.582 6.00628 15.1716 6.41669 14.6654 6.41669C14.1591 6.41669 13.7487 6.00628 13.7487 5.50002V4.58335H8.2487V5.50002C8.2487 6.00628 7.83829 6.41669 7.33203 6.41669C6.82577 6.41669 6.41536 6.00628 6.41536 5.50002V4.58335ZM18.332 10.0834H3.66536V18.3334C3.66536 18.5765 3.76194 18.8096 3.93385 18.9815C4.10576 19.1534 4.33892 19.25 4.58203 19.25H17.4154C17.6585 19.25 17.8916 19.1534 18.0635 18.9815C18.2355 18.8096 18.332 18.5765 18.332 18.3334V10.0834Z" fill="black"/>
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
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.33203 0.916687C7.83829 0.916687 8.2487 1.32709 8.2487 1.83335V2.75002H13.7487V1.83335C13.7487 1.32709 14.1591 0.916687 14.6654 0.916687C15.1716 0.916687 15.582 1.32709 15.582 1.83335V2.75002H17.4154C18.1447 2.75002 18.8442 3.03975 19.3599 3.55548C19.8756 4.0712 20.1654 4.77067 20.1654 5.50002V18.3334C20.1654 19.0627 19.8756 19.7622 19.3599 20.2779C18.8442 20.7936 18.1447 21.0834 17.4154 21.0834H4.58203C3.85269 21.0834 3.15321 20.7936 2.63749 20.2779C2.12176 19.7622 1.83203 19.0627 1.83203 18.3334V5.50002C1.83203 4.77067 2.12176 4.0712 2.63749 3.55548C3.15321 3.03975 3.85269 2.75002 4.58203 2.75002H6.41536V1.83335C6.41536 1.32709 6.82577 0.916687 7.33203 0.916687ZM6.41536 4.58335H4.58203C4.33892 4.58335 4.10576 4.67993 3.93385 4.85184C3.76194 5.02375 3.66536 5.2569 3.66536 5.50002V8.25002H18.332V5.50002C18.332 5.25691 18.2355 5.02375 18.0635 4.85184C17.8916 4.67993 17.6585 4.58335 17.4154 4.58335H15.582V5.50002C15.582 6.00628 15.1716 6.41669 14.6654 6.41669C14.1591 6.41669 13.7487 6.00628 13.7487 5.50002V4.58335H8.2487V5.50002C8.2487 6.00628 7.83829 6.41669 7.33203 6.41669C6.82577 6.41669 6.41536 6.00628 6.41536 5.50002V4.58335ZM18.332 10.0834H3.66536V18.3334C3.66536 18.5765 3.76194 18.8096 3.93385 18.9815C4.10576 19.1534 4.33892 19.25 4.58203 19.25H17.4154C17.6585 19.25 17.8916 19.1534 18.0635 18.9815C18.2355 18.8096 18.332 18.5765 18.332 18.3334V10.0834Z" fill="black"/>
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
              <div data-layer="Union" className="Union" style={{width: 18.33, height: 20.17, left: 1.83, top: 0.92, position: 'absolute', background: 'black'}} />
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
  </div>
</div>
  );
};

export default StatementDetails;