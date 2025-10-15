import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Statements = () => {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const handleOpenStatementDetails = () => {
    navigate('/complianceManager/statements/details');
  };

  const handleLabelClick = (statementId) => {
    console.log('Statement clicked:', statementId);
    navigate('/complianceManager/statements/details', { 
      state: { statementId: statementId } 
    });
  };

  const handleOpenOrders = () => {
    navigate('/complianceManager/orders');
  };

  const handleFilterClick = () => {
    setShowFilters(!showFilters);
    setShowSearch(false); // Закрываем поиск при открытии фильтров
  };

  const handleCloseFilters = () => {
    setShowFilters(false);
  };

  const handleSearchClick = () => {
    setShowSearch(!showSearch);
    setShowFilters(false); // Закрываем фильтры при открытии поиска
  };

  const handleCloseSearch = () => {
    setShowSearch(false);
  };

  return (
    <div data-layer="Statements" className="Statements" style={{width: 1512, height: 982, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
  <div data-layer="Sections" className="Sections" style={{width: 340, alignSelf: 'stretch', background: 'white', overflow: 'hidden', outline: '1px #F8E8E8 solid', outlineOffset: '-1px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Header" data-show-indicator="false" data-type="Main" className="Header" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
      <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
        <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Разделы</div>
      </div>
    </div>
    <div data-layer="List Section Buttons" className="ListSectionButtons" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="InputContainerWithoutButton" data-state="not_pressed" className="Inputcontainerwithoutbutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'inline-flex'}}>
        <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявления</div>
        </div>
      </div>
      <div data-layer="InputContainerDictionaryButton" data-state="not_pressed" className="Inputcontainerdictionarybutton" style={{alignSelf: 'stretch', height: 85, paddingLeft: 20, overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', display: 'inline-flex', cursor: 'pointer'}} onClick={handleOpenOrders}>
        <div data-layer="Text container" className="TextContainer" style={{flex: '1 1 0', paddingTop: 20, paddingBottom: 20, paddingRight: 16, overflow: 'hidden', justifyContent: 'flex-start', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Label" className="Label" style={{justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Распоряжения</div>
        </div>
      </div>
    </div>
  </div>
  <div data-layer="Sections" className="Sections" style={{flex: '1 1 0', alignSelf: 'stretch', background: 'white', overflow: 'hidden', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="SubHeader" data-type="TableHeader" className="Subheader" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Заявление</div>
        </div>
        <div data-layer="Search button" className="SearchButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleSearchClick}>
          <div data-svg-wrapper data-layer="Search" className="Search" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.25 19.25L13.7501 13.75M15.5833 9.16667C15.5833 12.7105 12.7105 15.5833 9.16667 15.5833C5.62284 15.5833 2.75 12.7105 2.75 9.16667C2.75 5.62284 5.62284 2.75 9.16667 2.75C12.7105 2.75 15.5833 5.62284 15.5833 9.16667Z" stroke="black" stroke-width="1.83333" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div data-layer="Download  button" className="DownloadButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
          <div data-svg-wrapper data-layer="Download" className="Download" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 18.5L5 12.5L6.41016 11.0801L10 14.6699L10 0.5L12 0.5L12 14.6699L15.5898 11.0898L17 12.5L11 18.5ZM17 21.5L5 21.5V19.5L17 19.5V21.5Z" fill="black"/>
            </svg>
          </div>
        </div>
        <div data-layer="Filter button" className="FilterButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterClick}>
          <div data-svg-wrapper data-layer="filter" className="Filter" style={{left: 31.50, top: 31.50, position: 'absolute'}}>
            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.31977 3.73047H16.6802C17.5436 3.73047 18.25 4.43686 18.25 5.30024V7.02698C18.25 7.65489 17.8576 8.43977 17.4651 8.83221L14.0901 11.8148C13.6192 12.2072 13.3052 12.9921 13.3052 13.62V16.995C13.3052 17.4659 12.9913 18.0938 12.5988 18.3293L11.5 19.0357C10.4797 19.6636 9.06686 18.9572 9.06686 17.7014V13.5415C9.06686 12.9921 8.75291 12.2857 8.43895 11.8933L5.4564 8.75372C5.06395 8.36128 4.75 7.65489 4.75 7.18396V5.37872C4.75 4.43686 5.4564 3.73047 6.31977 3.73047Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
      {showSearch && (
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
            <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCloseSearch}>
              <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_6195_77297)">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M5.34435 5.34315C5.73488 4.95262 6.05146 4.63604 6.05146 4.63604L11.0012 9.58579L15.951 4.63604C15.951 4.63604 16.2675 4.95262 16.6581 5.34315C17.0486 5.73367 17.3652 6.05025 17.3652 6.05025L12.4154 11L17.3652 15.9497C17.3652 15.9497 17.0486 16.2663 16.6581 16.6569C16.2675 17.0474 15.951 17.364 15.951 17.364L11.0012 12.4142L6.05149 17.3639C6.05149 17.3639 5.73488 17.0474 5.34436 16.6569C4.95383 16.2663 4.63727 15.9497 4.63727 15.9497L9.587 11L4.63725 6.05025C4.63725 6.05025 4.95383 5.73367 5.34435 5.34315Z" fill="black"/>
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
      {showFilters && (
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
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCloseFilters}>
            <div data-svg-wrapper data-layer="done" className="Done" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.06302 14.576L4.21302 10.726L2.92969 12.0094L8.06302 17.1427L19.063 6.14271L17.7797 4.85938L8.06302 14.576Z" fill="black"/>
              </svg>
            </div>
          </div>
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderLeft: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCloseFilters}>
            <div data-svg-wrapper data-layer="Cancel" className="Cancel" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M4.66197 4.37372C6.30797 2.79921 8.53974 1.83203 10.9974 1.83203C16.06 1.83203 20.1641 5.93609 20.1641 10.9987C20.1641 12.9437 19.5583 14.7473 18.5251 16.231C18.3516 16.4801 18.166 16.7202 17.9693 16.9505C17.9674 16.9527 17.9655 16.9549 17.9637 16.957C17.7646 17.1896 17.554 17.4121 17.3328 17.6237C15.6868 19.1982 13.4551 20.1654 10.9974 20.1654C5.93479 20.1654 1.83073 16.0613 1.83073 10.9987C1.83073 9.05366 2.43652 7.25011 3.46971 5.76643C3.64322 5.51728 3.82877 5.27715 4.02553 5.04689C4.02739 5.04471 4.02925 5.04254 4.03111 5.04036C4.23024 4.80777 4.44082 4.58526 4.66197 4.37372ZM6.06389 5.5728C7.3679 4.38601 9.09778 3.66536 10.9974 3.66536C15.0475 3.66536 18.3307 6.94861 18.3307 10.9987C18.3307 12.4902 17.8871 13.8749 17.1232 15.032L6.06389 5.5728ZM15.9309 16.4246L4.87155 6.96543C4.10773 8.1225 3.66406 9.50722 3.66406 10.9987C3.66406 15.0488 6.94731 18.332 10.9974 18.332C12.897 18.332 14.6269 17.6114 15.9309 16.4246Z" fill="black"/>
              </svg>
            </div>
          </div>
          <div data-layer="Close button" className="CloseButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderLeft: '1px #F8E8E8 solid', borderBottom: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCloseFilters}>
            <div data-svg-wrapper data-layer="Close" className="Close" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_6195_77251)">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M5.34435 5.34315C5.73488 4.95262 6.05146 4.63604 6.05146 4.63604L11.0012 9.58579L15.951 4.63604C15.951 4.63604 16.2675 4.95262 16.6581 5.34315C17.0486 5.73367 17.3652 6.05025 17.3652 6.05025L12.4154 11L17.3652 15.9497C17.3652 15.9497 17.0486 16.2663 16.6581 16.6569C16.2675 17.0474 15.951 17.364 15.951 17.364L11.0012 12.4142L6.05149 17.3639C6.05149 17.3639 5.73488 17.0474 5.34436 16.6569C4.95383 16.2663 4.63727 15.9497 4.63727 15.9497L9.587 11L4.63725 6.05025C4.63725 6.05025 4.95383 5.73367 5.34435 5.34315Z" fill="black"/>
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
        <div data-layer="InputContainerApplicationButton" data-state="not_pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', height: 85, position: 'relative', background: '#F6F6F6', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{width: 1310, justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Номер заявления</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Номер договора</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Дата создания</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Продукт</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Сумма к возврату</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Тип расторжения</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Статус</div>
            </div>
          </div>
          <div data-layer="Refresh button" className="RefreshButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
            <div data-svg-wrapper data-layer="refresh" className="Refresh" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.1752 5.82214C14.846 4.49297 13.0219 3.66797 10.996 3.66797C6.94437 3.66797 3.67188 6.94964 3.67188 11.0013C3.67188 15.053 6.94437 18.3346 10.996 18.3346C14.4152 18.3346 17.266 15.9971 18.0819 12.8346H16.1752C15.4235 14.9705 13.3885 16.5013 10.996 16.5013C7.96187 16.5013 5.49604 14.0355 5.49604 11.0013C5.49604 7.96714 7.96187 5.5013 10.996 5.5013C12.5177 5.5013 13.8744 6.1338 14.8644 7.13297L11.9127 10.0846H18.3294V3.66797L16.1752 5.82214Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{width: 1310, justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left', cursor: 'pointer'}} onClick={() => handleLabelClick('RZ-1234BS')}>RZ-1234BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-1234BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, background: 'white', overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>800 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleOpenStatementDetails}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{width: 1310, justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleOpenStatementDetails}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{width: 1310, justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Отправлено на согласование</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleOpenStatementDetails}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerApplicationButton" data-state="pressed" className="Inputcontainerapplicationbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{width: 1310, justifyContent: 'flex-start', alignItems: 'center', gap: 16, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 31, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>RZ-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>GONS-5678AS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1 200 000 ₸ </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Досрочное погашение займа</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 159, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 355, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Отправлено на согласование</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', cursor: 'pointer'}} onClick={handleOpenStatementDetails}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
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
  );
};

export default Statements;