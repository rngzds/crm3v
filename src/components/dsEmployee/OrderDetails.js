import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OrderDetails = () => {
  const navigate = useNavigate();
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSearchPanel, setShowSearchPanel] = useState(false);

  const handleBack = () => {
    navigate('/dsEmployee/orders');
  };

  const handleCreateClick = () => {
    navigate('/dsEmployee/orders/edit');
  };

  const handleFilterClick = () => {
    setShowFilterPanel(!showFilterPanel);
    if (!showFilterPanel) {
      setShowSearchPanel(false); // Закрываем панель поиска при открытии фильтра
    }
  };

  const handleSearchClick = () => {
    setShowSearchPanel(!showSearchPanel);
    if (!showSearchPanel) {
      setShowFilterPanel(false); // Закрываем панель фильтра при открытии поиска
    }
  };

  const handleSaveClick = () => {
    console.log('Save button clicked');
    // TODO: Implement save functionality
  };

  const handleDeleteClick = () => {
    console.log('Delete button clicked');
    // TODO: Implement delete functionality
  };

  const handleFilterApply = () => {
    console.log('Filter applied');
    setShowFilterPanel(false);
    // TODO: Implement filter application logic
  };

  const handleFilterCancel = () => {
    console.log('Filter cancelled');
    setShowFilterPanel(false);
    // TODO: Implement filter reset logic
  };

  const handleFilterClose = () => {
    setShowFilterPanel(false);
  };

  const handleSearchClose = () => {
    setShowSearchPanel(false);
  };

  const handleStatementClick = () => {
    navigate('/dsEmployee/statements/details');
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
  <div data-layer="Sections" className="Sections" style={{width: 1172, alignSelf: 'stretch', background: 'white', overflow: 'hidden', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="SubHeader" data-type="OrderHeader" className="Subheader" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Back button" className="BackButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleBack}>
          <div data-svg-wrapper data-layer="Chewron left" className="ChewronLeft" style={{left: 32, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L7 10.5L15 3" stroke="black" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Распоряжение 7734BS от 06.10.2025</div>
        </div>
        <div data-layer="Filter button" className="FilterButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterClick}>
          <div data-svg-wrapper data-layer="filter" className="Filter" style={{left: 31.50, top: 31.50, position: 'absolute'}}>
            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.31977 3.73047H16.6802C17.5436 3.73047 18.25 4.43686 18.25 5.30024V7.02698C18.25 7.65489 17.8576 8.43977 17.4651 8.83221L14.0901 11.8148C13.6192 12.2072 13.3052 12.9921 13.3052 13.62V16.995C13.3052 17.4659 12.9913 18.0938 12.5988 18.3293L11.5 19.0357C10.4797 19.6636 9.06686 18.9572 9.06686 17.7014V13.5415C9.06686 12.9921 8.75291 12.2857 8.43895 11.8933L5.4564 8.75372C5.06395 8.36128 4.75 7.65489 4.75 7.18396V5.37872C4.75 4.43686 5.4564 3.73047 6.31977 3.73047Z" fill="black"/>
            </svg>
          </div>
        </div>
        <div data-layer="Search button" className="SearchButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleSearchClick}>
          <div data-svg-wrapper data-layer="Search" className="Search" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.25 19.25L13.7501 13.75M15.5833 9.16667C15.5833 12.7105 12.7105 15.5833 9.16667 15.5833C5.62284 15.5833 2.75 12.7105 2.75 9.16667C2.75 5.62284 5.62284 2.75 9.16667 2.75C12.7105 2.75 15.5833 5.62284 15.5833 9.16667Z" stroke="black" stroke-width="1.83333" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div data-layer="Create Button" className="CreateButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCreateClick}>
          <div data-svg-wrapper data-layer="create" className="Create" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.6475 8.99609L5.89551 19.748H2.25V16.1025L13.002 5.35059L16.6475 8.99609ZM4.19434 16.9092V17.8037H5.08887L13.8955 8.99609L13.002 8.10254L4.19434 16.9092ZM16.501 2.25C16.7537 2.25 16.997 2.3378 17.1914 2.53223L19.4658 4.80664C19.8449 5.18577 19.8449 5.79861 19.4658 6.17773L17.6875 7.95605L14.042 4.31055L15.8203 2.53223C16.005 2.34757 16.2483 2.25005 16.501 2.25Z" fill="black"/>
            </svg>
          </div>
        </div>
        <div data-layer="Save button" className="SaveButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleSaveClick}>
          <div data-svg-wrapper data-layer="save" className="Save" style={{left: 32.45, top: 31.70, position: 'absolute'}}>
            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.72764 4.53597C5.74471 4.53589 5.76177 4.53582 5.77936 4.53574C5.83678 4.5355 5.8942 4.53546 5.95162 4.53542C5.99312 4.53529 6.03462 4.53516 6.07611 4.53501C6.19034 4.53464 6.30456 4.53444 6.41879 4.53427C6.51672 4.5341 6.61466 4.53383 6.71259 4.53356C7.03532 4.53268 7.35804 4.53211 7.68077 4.53162C7.76484 4.53149 7.8489 4.53136 7.93297 4.53123C8.45519 4.53041 8.97742 4.5297 9.49964 4.52925C9.62062 4.52915 9.74159 4.52904 9.86257 4.52893C9.90767 4.52889 9.90767 4.52889 9.95368 4.52885C10.4404 4.5284 10.927 4.52731 11.4137 4.52596C11.9135 4.52459 12.4134 4.52381 12.9133 4.52362C13.1938 4.5235 13.4744 4.52311 13.755 4.52204C13.994 4.52112 14.2331 4.52076 14.4721 4.52109C14.594 4.52125 14.7158 4.52115 14.8376 4.52034C14.9495 4.51961 15.0613 4.51963 15.1731 4.52022C15.2133 4.52031 15.2535 4.52013 15.2937 4.51965C15.6786 4.51528 15.99 4.63531 16.3294 4.81171C16.3562 4.82515 16.3562 4.82515 16.3836 4.83887C16.4552 4.87535 16.5143 4.90709 16.5715 4.96431C16.589 4.95555 16.6066 4.94679 16.6246 4.93777C16.635 4.95716 16.6455 4.97655 16.6562 4.99653C16.7084 5.07695 16.7629 5.12881 16.8351 5.19186C17.0597 5.39241 17.2723 5.60515 17.4857 5.81755C17.5331 5.86462 17.5806 5.91158 17.6282 5.95841C17.897 6.22289 18.1415 6.48052 18.3496 6.7955C18.3672 6.81301 18.3847 6.83053 18.4027 6.84858C18.4262 6.89883 18.4481 6.94982 18.4691 7.00117C18.4803 7.02841 18.4915 7.05564 18.5031 7.08369C18.5602 7.2308 18.5951 7.34934 18.5955 7.50847C18.5957 7.53512 18.5957 7.53512 18.5959 7.5623C18.5962 7.62178 18.5962 7.68124 18.5961 7.74072C18.5963 7.78381 18.5965 7.82691 18.5967 7.87C18.5971 7.98839 18.5973 8.10678 18.5974 8.22518C18.5975 8.35289 18.598 8.48059 18.5984 8.6083C18.5993 8.91671 18.5997 9.22512 18.6001 9.53353C18.6003 9.67885 18.6005 9.82416 18.6008 9.96948C18.6015 10.4527 18.6022 10.9359 18.6025 11.4191C18.6025 11.4655 18.6025 11.4655 18.6025 11.5128C18.6026 11.5438 18.6026 11.5748 18.6026 11.6068C18.6026 11.6696 18.6027 11.7324 18.6027 11.7952C18.6027 11.8419 18.6027 11.8419 18.6028 11.8896C18.6031 12.3941 18.6042 12.8987 18.6057 13.4032C18.6072 13.9214 18.608 14.4397 18.6081 14.958C18.6082 15.2488 18.6086 15.5397 18.6098 15.8306C18.6107 16.0783 18.6111 16.3261 18.6106 16.5738C18.6104 16.7001 18.6105 16.8264 18.6114 16.9527C18.6122 17.0686 18.6121 17.1845 18.6114 17.3003C18.6113 17.342 18.6114 17.3837 18.612 17.4254C18.6157 17.7238 18.5681 18.0227 18.3605 18.2544C18.3482 18.2651 18.3358 18.2758 18.3231 18.2869C18.2944 18.3164 18.2944 18.3164 18.265 18.3466C18.1106 18.4976 17.9591 18.6234 17.7711 18.7311C17.724 18.7581 17.6783 18.7875 17.6331 18.8177C17.49 18.8607 17.3596 18.8784 17.2101 18.8775C17.1798 18.8776 17.1797 18.8776 17.1488 18.8777C17.0814 18.878 17.0139 18.8778 16.9465 18.8777C16.8975 18.8777 16.8486 18.8778 16.7997 18.878C16.6653 18.8782 16.531 18.8782 16.3967 18.8781C16.2518 18.878 16.1069 18.8782 15.9619 18.8784C15.6781 18.8788 15.3942 18.8788 15.1104 18.8788C14.8797 18.8787 14.649 18.8788 14.4183 18.8789C14.3691 18.8789 14.3691 18.8789 14.3188 18.8789C14.2522 18.879 14.1855 18.879 14.1188 18.879C13.5646 18.8793 13.0105 18.8793 12.4563 18.8791C12.4387 18.8791 12.4211 18.8791 12.4029 18.8791C12.3673 18.8791 12.3317 18.8791 12.296 18.8791C11.7416 18.879 11.1871 18.8792 10.6326 18.8797C10.0095 18.8802 9.38634 18.8805 8.76321 18.8804C8.43333 18.8803 8.10346 18.8804 7.77358 18.8808C7.49278 18.8811 7.21198 18.8811 6.93118 18.8808C6.7879 18.8807 6.64464 18.8806 6.50136 18.8809C6.37019 18.8812 6.23902 18.8812 6.10785 18.8808C6.06041 18.8807 6.01298 18.8808 5.96555 18.881C5.47848 18.883 5.12989 18.7458 4.76914 18.4038C4.38526 17.9989 4.30236 17.562 4.30342 17.0254C4.30332 16.9777 4.3032 16.9301 4.30306 16.8824C4.30273 16.7518 4.30274 16.6212 4.3028 16.4906C4.30281 16.3496 4.30252 16.2086 4.30227 16.0676C4.30183 15.7914 4.30168 15.5153 4.30165 15.2391C4.30163 15.0146 4.30152 14.7901 4.30135 14.5656C4.30088 13.9287 4.30064 13.2918 4.30068 12.6549C4.30068 12.6206 4.30068 12.5863 4.30068 12.5509C4.30068 12.5165 4.30069 12.4822 4.30069 12.4468C4.30071 11.89 4.3002 11.3332 4.29945 10.7764C4.29869 10.2044 4.29832 9.63243 4.29837 9.06043C4.29839 8.73942 4.29824 8.41841 4.29767 8.0974C4.29719 7.82405 4.29707 7.55071 4.29743 7.27736C4.29761 7.13799 4.29761 6.99863 4.29715 6.85926C4.29673 6.73147 4.29681 6.60368 4.29727 6.47589C4.29735 6.42986 4.29726 6.38384 4.29696 6.33782C4.2944 5.91293 4.35039 5.46337 4.6406 5.12852C4.66304 5.10936 4.68548 5.0902 4.7086 5.07046C4.73626 5.04062 4.7639 5.01076 4.79154 4.98089C5.03372 4.73924 5.38167 4.53684 5.72764 4.53597ZM6.8651 6.46469C6.77192 6.59033 6.74872 6.64694 6.74741 6.80299C6.74723 6.82008 6.74706 6.83718 6.74688 6.85479C6.74635 6.91146 6.74605 6.96814 6.74578 7.02481C6.74567 7.04418 6.74556 7.06355 6.74545 7.08351C6.7449 7.18608 6.74452 7.28864 6.74427 7.39121C6.74398 7.49699 6.74307 7.60276 6.74201 7.70854C6.74132 7.79 6.74109 7.87146 6.741 7.95293C6.74087 7.99191 6.74056 8.03089 6.74007 8.06986C6.73942 8.12456 6.73945 8.17922 6.73963 8.23392C6.73948 8.26499 6.73932 8.29606 6.73916 8.32808C6.75497 8.43348 6.79255 8.49067 6.85826 8.57361C6.92266 8.62111 6.92266 8.62111 6.99096 8.65323C7.00752 8.66254 7.02409 8.67185 7.04115 8.68145C7.10254 8.70872 7.14274 8.71282 7.20954 8.71257C7.24311 8.71264 7.24311 8.71264 7.27735 8.71271C7.3018 8.71249 7.32625 8.71227 7.35144 8.71204C7.39056 8.712 7.39056 8.712 7.43046 8.71196C7.51809 8.71181 7.60571 8.71127 7.69334 8.71074C7.75607 8.71055 7.81879 8.71038 7.88152 8.71023C8.05211 8.70977 8.22269 8.70896 8.39327 8.70808C8.49981 8.70754 8.60634 8.70711 8.71288 8.70671C8.73056 8.70665 8.74825 8.70658 8.76646 8.70652C8.80239 8.70638 8.83831 8.70625 8.87423 8.70612C9.21121 8.70487 9.54819 8.70329 9.88517 8.7016C10.1742 8.70015 10.4632 8.69899 10.7522 8.69802C11.0878 8.69691 11.4235 8.69562 11.7591 8.69406C11.795 8.69389 11.8308 8.69373 11.8666 8.69356C11.8842 8.69348 11.9018 8.6934 11.92 8.69331C12.044 8.69275 12.1681 8.69231 12.2921 8.69191C12.4592 8.69137 12.6263 8.69056 12.7934 8.68956C12.8547 8.68924 12.9161 8.689 12.9774 8.68886C13.0611 8.68865 13.1448 8.68812 13.2286 8.68751C13.2528 8.68753 13.2771 8.68754 13.3021 8.68756C13.5272 8.68572 13.5272 8.68572 13.725 8.58947C13.8191 8.46194 13.8413 8.38028 13.8431 8.22381C13.8436 8.18997 13.844 8.15612 13.8444 8.12125C13.8447 8.08423 13.845 8.0472 13.8453 8.01017C13.8454 7.99148 13.8456 7.97279 13.8457 7.95353C13.8464 7.85451 13.8469 7.7555 13.8473 7.65648C13.8477 7.5748 13.8484 7.49313 13.8495 7.41146C13.8508 7.31259 13.8515 7.21374 13.8516 7.11487C13.8518 7.07734 13.8522 7.03981 13.8529 7.00229C13.8563 6.78601 13.8553 6.61677 13.7053 6.45049C13.6073 6.35839 13.5122 6.34107 13.3806 6.34085C13.3582 6.34074 13.3358 6.34064 13.3128 6.34054C13.2883 6.34056 13.2639 6.34058 13.2387 6.34061C13.2126 6.34053 13.1865 6.34045 13.1597 6.34037C13.072 6.34014 12.9844 6.3401 12.8968 6.34006C12.8341 6.33994 12.7713 6.3398 12.7086 6.33966C12.5202 6.33927 12.3318 6.33911 12.1435 6.33898C12.0547 6.33892 11.966 6.33882 11.8772 6.33872C11.5822 6.33839 11.2872 6.33812 10.9922 6.33803C10.9638 6.33802 10.9638 6.33802 10.9349 6.33801C10.916 6.33801 10.8971 6.338 10.8776 6.33799C10.8393 6.33798 10.8009 6.33797 10.7626 6.33796C10.7436 6.33795 10.7245 6.33795 10.7049 6.33794C10.3968 6.33784 10.0886 6.33737 9.78043 6.33676C9.46394 6.33613 9.14746 6.33579 8.83098 6.33576C8.65332 6.33574 8.47566 6.33558 8.298 6.33511C8.13091 6.33467 7.96381 6.33461 7.79671 6.33484C7.73538 6.33486 7.67405 6.33475 7.61271 6.33449C7.52899 6.33415 7.44528 6.3343 7.36155 6.33458C7.33728 6.33437 7.31301 6.33415 7.288 6.33393C7.127 6.33518 6.99069 6.35403 6.8651 6.46469ZM9.656 11.8561C9.62561 11.8842 9.59449 11.9116 9.56316 11.9387C9.06969 12.386 8.86862 13.0751 8.81624 13.7147C8.79089 14.4113 9.04076 15.0619 9.49226 15.5865C9.59016 15.6887 9.69459 15.7823 9.80409 15.8718C9.82667 15.8913 9.82667 15.8913 9.8497 15.9112C10.1105 16.124 10.4357 16.2507 10.754 16.3493C10.8391 16.3761 10.8391 16.3761 10.9051 16.4045C11.0892 16.4726 11.2892 16.4606 11.4827 16.4607C11.511 16.461 11.5394 16.4613 11.5686 16.4617C11.7557 16.462 11.9302 16.4428 12.113 16.4026C12.113 16.3851 12.113 16.3676 12.113 16.3495C12.1409 16.3479 12.1688 16.3462 12.1976 16.3446C12.5852 16.2942 12.9727 16.0604 13.2499 15.794C13.2983 15.7477 13.347 15.7081 13.4001 15.6678C13.5481 15.5423 13.651 15.3682 13.7584 15.2084C13.7815 15.1751 13.7815 15.1751 13.8052 15.1411C14.1643 14.5914 14.2144 13.8743 14.1034 13.2445C13.9704 12.6109 13.6142 12.0901 13.1215 11.6787C13.1062 11.6651 13.0909 11.6516 13.0751 11.6376C12.8003 11.4099 12.4297 11.2796 12.0864 11.201C12.0616 11.195 12.0368 11.1891 12.0113 11.1829C11.1657 11.0103 10.2812 11.2753 9.656 11.8561Z" fill="black"/>
            <path d="M19.4844 1.39062C19.5112 1.39062 19.5381 1.39062 19.5657 1.39062C19.5523 1.41746 19.5389 1.4443 19.525 1.47196C19.5116 1.44512 19.4982 1.41828 19.4844 1.39062Z" fill="black"/>
            <path d="M9.19531 18.1445C9.27664 18.1852 9.27664 18.1852 9.27664 18.1852L9.19531 18.1445Z" fill="black"/>
            <path d="M9.39844 11.4336C9.47977 11.4743 9.47977 11.4743 9.47977 11.4743L9.39844 11.4336Z" fill="black"/>
            <path d="M4.60156 3.58594C4.68289 3.6266 4.68289 3.6266 4.68289 3.6266L4.60156 3.58594Z" fill="black"/>
            </svg>
          </div>
        </div>
        <div data-layer="Delete Button" className="DeleteButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleDeleteClick}>
          <div data-svg-wrapper data-layer="delete" className="Delete" style={{left: 32, top: 31.20, position: 'absolute'}}>
            <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.5029 6.61621V17.6162C16.5028 18.6244 15.6772 19.4492 14.6689 19.4492H7.33594C6.32771 19.4492 5.50311 18.6244 5.50293 17.6162V6.61621H16.5029ZM13.2939 2.94922L14.2109 3.86621H17.4189V5.69922H4.58594V3.86621H7.79395L8.71094 2.94922H13.2939Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
      {showSearchPanel && (
        <div data-layer="FilterSearchPanel" data-type="SearchSettings" className="Filtersearchpanel" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
          <div data-layer="Input Fields List" className="InputFieldsList" style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
            <div data-layer="Dropdown" data-state="dropdown_selected" className="Dropdown" style={{flex: '1 1 0', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
              <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
                <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Тип поиска</div>
                <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Все</div>
              </div>
              <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
                <div data-svg-wrapper data-layer="Chewron down" className="ChewronDown" style={{left: 31, top: 32, position: 'absolute'}}>
                  <svg width="23" height="22" viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 7.5L11.5 15.5L4 7.5" stroke="black" stroke-width="2"/>
                  </svg>
                </div>
              </div>
            </div>
            <div data-layer="Input Field" data-state="not_pressed" className="InputField" style={{flex: '1 1 0', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
              <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
                <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Поиск</div>
              </div>
              <div data-layer="Input button" className="InputButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
                <div data-svg-wrapper data-layer="keyboard" className="Keyboard" style={{left: 31, top: 32, position: 'absolute'}}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.8724 6.08464V9.7513H5.7999L9.08156 6.46047L7.78906 5.16797L2.28906 10.668L7.78906 16.168L9.08156 14.8755L5.7999 11.5846H19.7057V6.08464H17.8724Z" fill="black"/>
                  </svg>
                </div>
              </div>
            </div>
            <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleSearchClose}>
              <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_6195_77297)">
                <path fillRule="evenodd" clipRule="evenodd" d="M5.34435 5.34315C5.73488 4.95262 6.05146 4.63604 6.05146 4.63604L11.0012 9.58579L15.951 4.63604C15.951 4.63604 16.2675 4.95262 16.6581 5.34315C17.0486 5.73367 17.3652 6.05025 17.3652 6.05025L12.4154 11L17.3652 15.9497C17.3652 15.9497 17.0486 16.2663 16.6581 16.6569C16.2675 17.0474 15.951 17.364 15.951 17.364L11.0012 12.4142L6.05149 17.3639C6.05149 17.3639 5.73488 17.0474 5.34436 16.6569C4.95383 16.2663 4.63727 15.9497 4.63727 15.9497L9.587 11L4.63725 6.05025C4.63725 6.05025 4.95383 5.73367 5.34435 5.34315Z" fill="black"/>
                </g>
                <defs>
                <clipPath id="clip0_6195_77297">
                <rect width="22" height="22" fill="white"/>
                </clipPath>
                </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
      {showFilterPanel && (
        <div data-layer="FilterSearchPanel" data-type="FilterSettings" className="Filtersearchpanel" style={{alignSelf: 'stretch', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
          <div data-layer="Dropdown" data-state="dropdown_selected" className="Dropdown" style={{flex: '1 1 0', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Продукты</div>
              <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Все</div>
            </div>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="Chewron down" className="ChewronDown" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="23" height="22" viewBox="0 0 23 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 7.5L11.5 15.5L4 7.5" stroke="black" stroke-width="2"/>
                </svg>
              </div>
            </div>
          </div>
          <div data-layer="Dropdown" data-state="dropdown_selected" className="Dropdown" style={{flex: '1 1 0', height: 85, paddingLeft: 20, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
            <div data-layer="Text field container" className="TextFieldContainer" style={{flex: '1 1 0', height: 85, paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#6B6D80', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Статус</div>
              <div data-layer="Input text" className="InputText" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: '#071222', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Все</div>
            </div>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
              <div data-svg-wrapper data-layer="Chewron down" className="ChewronDown" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.5 7.5L11 15.5L3.5 7.5" stroke="black" stroke-width="2"/>
                </svg>
              </div>
            </div>
          </div>
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterApply}>
            <div data-svg-wrapper data-layer="done" className="Done" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.06302 14.576L4.21302 10.726L2.92969 12.0094L8.06302 17.1427L19.063 6.14271L17.7797 4.85938L8.06302 14.576Z" fill="black"/>
              </svg>
            </div>
          </div>
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterCancel}>
            <div data-svg-wrapper data-layer="Cancel" className="Cancel" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M4.66197 4.37372C6.30797 2.79921 8.53974 1.83203 10.9974 1.83203C16.06 1.83203 20.1641 5.93609 20.1641 10.9987C20.1641 12.9437 19.5583 14.7473 18.5251 16.231C18.3516 16.4801 18.166 16.7202 17.9693 16.9505C17.9674 16.9527 17.9655 16.9549 17.9637 16.957C17.7646 17.1896 17.554 17.4121 17.3328 17.6237C15.6868 19.1982 13.4551 20.1654 10.9974 20.1654C5.93479 20.1654 1.83073 16.0613 1.83073 10.9987C1.83073 9.05366 2.43652 7.25011 3.46971 5.76643C3.64322 5.51728 3.82877 5.27715 4.02553 5.04689C4.02739 5.04471 4.02925 5.04254 4.03111 5.04036C4.23024 4.80777 4.44082 4.58526 4.66197 4.37372ZM6.06389 5.5728C7.3679 4.38601 9.09778 3.66536 10.9974 3.66536C15.0475 3.66536 18.3307 6.94861 18.3307 10.9987C18.3307 12.4902 17.8871 13.8749 17.1232 15.032L6.06389 5.5728ZM15.9309 16.4246L4.87155 6.96543C4.10773 8.1225 3.66406 9.50722 3.66406 10.9987C3.66406 15.0488 6.94731 18.332 10.9974 18.332C12.897 18.332 14.6269 17.6114 15.9309 16.4246Z" fill="black"/>
              </svg>
            </div>
          </div>
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterClose}>
            <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6195_77251)">
              <path fillRule="evenodd" clipRule="evenodd" d="M5.34435 5.34315C5.73488 4.95262 6.05146 4.63604 6.05146 4.63604L11.0012 9.58579L15.951 4.63604C15.951 4.63604 16.2675 4.95262 16.6581 5.34315C17.0486 5.73367 17.3652 6.05025 17.3652 6.05025L12.4154 11L17.3652 15.9497C17.3652 15.9497 17.0486 16.2663 16.6581 16.6569C16.2675 17.0474 15.951 17.364 15.951 17.364L11.0012 12.4142L6.05149 17.3639C6.05149 17.3639 5.73488 17.0474 5.34436 16.6569C4.95383 16.2663 4.63727 15.9497 4.63727 15.9497L9.587 11L4.63725 6.05025C4.63725 6.05025 4.95383 5.73367 5.34435 5.34315Z" fill="black"/>
              </g>
              <defs>
              <clipPath id="clip0_6195_77251">
              <rect width="22" height="22" fill="white"/>
              </clipPath>
              </defs>
              </svg>
            </div>
          </div>
        </div>
      )}
      <div data-layer="list of applications" className="ListOfApplications" style={{alignSelf: 'stretch', overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
        <div data-layer="InputContainerApplicationButton" data-state="not_pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: '#F6F6F6', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Номер заявления</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Номер договора</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Дата создания</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Продукт</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Сумма к возврату</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Тип расторжения</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Статус</div>
            </div>
          </div>
          <div data-layer="Refresh button" className="RefreshButton" style={{width: 85, height: 85, right: 0, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
            <div data-svg-wrapper data-layer="refresh" className="Refresh" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.1752 5.82214C14.846 4.49297 13.0219 3.66797 10.996 3.66797C6.94437 3.66797 3.67188 6.94964 3.67188 11.0013C3.67188 15.053 6.94437 18.3346 10.996 18.3346C14.4152 18.3346 17.266 15.9971 18.0819 12.8346H16.1752C15.4235 14.9705 13.3885 16.5013 10.996 16.5013C7.96187 16.5013 5.49604 14.0355 5.49604 11.0013C5.49604 7.96714 7.96187 5.5013 10.996 5.5013C12.5177 5.5013 13.8744 6.1338 14.8644 7.13297L11.9127 10.0846H18.3294V3.66797L16.1752 5.82214Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex', cursor: 'pointer'}} onClick={handleStatementClick}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-1234BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-1234BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, background: 'white', overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>800 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, right: 0, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex', cursor: 'pointer'}} onClick={handleStatementClick}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, right: 0, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex', cursor: 'pointer'}} onClick={handleStatementClick}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Отправлено на согласование</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, right: 0, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex', cursor: 'pointer'}} onClick={handleStatementClick}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 140, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 600, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Отправлено на согласование</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, right: 0, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'center', display: 'flex'}}>
      <div data-layer="ActionButtonWithoutRounding" data-state="not_pressed" className="Actionbuttonwithoutrounding" style={{alignSelf: 'stretch', height: 85, background: 'black', overflow: 'hidden', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex', cursor: 'pointer'}} onClick={handleBack}>
        <div data-layer="Button Text" className="ButtonText" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'white', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Отправить на согласование</div>
      </div>
      <div data-layer="Pagination" className="Pagination" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderTop: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden'}}>
          <div data-svg-wrapper data-layer="Chewron left" className="ChewronLeft" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L7 10.5L15 3" stroke="black" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <div data-layer="Page" className="Page" style={{flex: '1 1 0', height: 85, paddingLeft: 20, paddingRight: 20, paddingTop: 33, paddingBottom: 33, background: '#FBF9F9', overflow: 'hidden', borderLeft: '1px #F8E8E8 solid', borderRight: '1px #F8E8E8 solid', justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Label" className="Label" style={{flex: '1 1 0', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>10 из 200</div>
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
</div>
  );
};

export default OrderDetails;