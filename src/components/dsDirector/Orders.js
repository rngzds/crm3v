import React from 'react';
import { useNavigate } from 'react-router-dom';

const Orders = () => {
  const navigate = useNavigate();

  const handleOrderClick = (orderId, event) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Order clicked:', orderId);
    console.log('Navigating to:', `/dsDirector/orders/details?orderId=${orderId}`);
    navigate(`/dsDirector/orders/details?orderId=${orderId}`);
  };

  const handleCreateOrder = () => {
    console.log('Create order clicked');
    // TODO: Implement create order functionality
  };

  const handleFilterClick = () => {
    console.log('Filter clicked');
    // TODO: Implement filter functionality
  };

  const handleSearchClick = () => {
    console.log('Search clicked');
    // TODO: Implement search functionality
  };

  const handleDownloadClick = () => {
    console.log('Download clicked');
    // TODO: Implement download functionality
  };

  const handleRefreshClick = () => {
    console.log('Refresh clicked');
    // TODO: Implement refresh functionality
  };

  return (
    <div data-layer="Sections" className="Sections" style={{width: 1512, height: 982, justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
  <div data-layer="Sections Left" className="SectionsLeft" style={{width: 340, alignSelf: 'stretch', background: 'white', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'inline-flex'}}>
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
  <div data-layer="Sections Right" className="SectionsRight" style={{flex: '1 1 0', alignSelf: 'stretch', background: 'white', overflow: 'hidden', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start', display: 'inline-flex'}}>
    <div data-layer="Container with elements" className="ContainerWithElements" style={{alignSelf: 'stretch', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
      <div data-layer="SubHeader" data-type="TableHeader" className="Subheader" style={{alignSelf: 'stretch', height: 85, background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'space-between', alignItems: 'center', display: 'inline-flex'}}>
        <div data-layer="Title" className="Title" style={{flex: '1 1 0', height: 85, justifyContent: 'center', alignItems: 'center', gap: 10, display: 'flex'}}>
          <div data-layer="Screen Title" className="ScreenTitle" style={{flex: '1 1 0', textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic', textAlign: 'center', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word'}}>Распоряжение</div>
        </div>
        <div data-layer="Increase button" className="IncreaseButton" style={{width: 85, height: 85, position: 'relative', background: 'black', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleCreateOrder}>
          <div data-svg-wrapper data-layer="Plus" className="Plus" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M11 3C11.5523 3 12 3 12 3V10H19C19 10 19 10.4477 19 11C19 11.5523 19 12 19 12L12 12V19C12 19 11.5523 19 11 19C10.4477 19 10 19 10 19V12L3.00004 12C3.00004 12 3 11.5523 3 11C3 10.4477 3.00004 10 3.00004 10L10 10V3C10 3 10.4477 3 11 3Z" fill="white"/>
            </svg>
          </div>
        </div>
        <div data-layer="Filter button" className="FilterButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleFilterClick}>
          <div data-svg-wrapper data-layer="filter" className="Filter" style={{left: 31.50, top: 31.50, position: 'absolute'}}>
            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.31977 3.72949H16.6802C17.5436 3.72949 18.25 4.43589 18.25 5.29926V7.026C18.25 7.65391 17.8576 8.4388 17.4651 8.83124L14.0901 11.8138C13.6192 12.2062 13.3052 12.9911 13.3052 13.619V16.994C13.3052 17.465 12.9913 18.0929 12.5988 18.3283L11.5 19.0347C10.4797 19.6626 9.06686 18.9562 9.06686 17.7004V13.5405C9.06686 12.9911 8.75291 12.2847 8.43895 11.8923L5.4564 8.75275C5.06395 8.36031 4.75 7.65391 4.75 7.18298V5.37775C4.75 4.43589 5.4564 3.72949 6.31977 3.72949Z" fill="black"/>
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
        <div data-layer="Download  button" className="DownloadButton" style={{width: 85, height: 85, position: 'relative', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid', cursor: 'pointer'}} onClick={handleDownloadClick}>
          <div data-svg-wrapper data-layer="Download" className="Download" style={{left: 31, top: 32, position: 'absolute'}}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 18.5L5 12.5L6.41016 11.0801L10 14.6699L10 0.5L12 0.5L12 14.6699L15.5898 11.0898L17 12.5L11 18.5ZM17 21.5L5 21.5V19.5L17 19.5V21.5Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>
      <div data-layer="list of applications" className="ListOfApplications" style={{alignSelf: 'stretch', overflow: 'hidden', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start', display: 'flex'}}>
        <div data-layer="InputContainerOrderButton" data-state="not_pressed" className="Inputcontainerorderbutton" style={{alignSelf: 'stretch', position: 'relative', background: '#F6F6F6', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex'}}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Номер распоряжения</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Наименование продукта</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Дата формирования</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Кол-во заявлений</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>Статус</div>
            </div>
          </div>
          <div data-layer="Refresh button" className="RefreshButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden', borderRight: '1px #F8E8E8 solid'}}>
            <div data-svg-wrapper data-layer="refresh" className="Refresh" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.1752 5.82116C14.846 4.49199 13.0219 3.66699 10.996 3.66699C6.94437 3.66699 3.67188 6.94866 3.67188 11.0003C3.67188 15.052 6.94437 18.3337 10.996 18.3337C14.4152 18.3337 17.266 15.9962 18.0819 12.8337H16.1752C15.4235 14.9695 13.3885 16.5003 10.996 16.5003C7.96187 16.5003 5.49604 14.0345 5.49604 11.0003C5.49604 7.96616 7.96187 5.50033 10.996 5.50033C12.5177 5.50033 13.8744 6.13283 14.8644 7.13199L11.9127 10.0837H18.3294V3.66699L16.1752 5.82116Z" fill="black"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerOrderButton" data-state="pressed" className="Inputcontainerorderbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex', cursor: 'pointer'}} onClick={(e) => handleOrderClick('7734BS', e)}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>7734BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АО Береке Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>2</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerOrderButton" data-state="pressed" className="Inputcontainerorderbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex', cursor: 'pointer'}} onClick={(e) => handleOrderClick('1234BS', e)}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>1234BS</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат АТФ Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>10</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
            <div data-svg-wrapper data-layer="Chewron right" className="ChewronRight" style={{left: 31, top: 32, position: 'absolute'}}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 4L15 11.5L7 19" stroke="black" stroke-width="2"/>
              </svg>
            </div>
          </div>
        </div>
        <div data-layer="InputContainerOrderButton" data-state="pressed" className="Inputcontainerorderbutton" style={{alignSelf: 'stretch', position: 'relative', background: 'white', overflow: 'hidden', borderBottom: '1px #F8E8E8 solid', justifyContent: 'flex-start', alignItems: 'center', gap: 8, display: 'inline-flex', cursor: 'pointer'}} onClick={(e) => handleOrderClick('5678AC', e)}>
          <div data-layer="Container" className="Container" style={{flex: '1 1 0', justifyContent: 'flex-start', alignItems: 'center', gap: 20, display: 'flex'}}>
            <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, position: 'relative', overflow: 'hidden'}}>
              <div data-svg-wrapper data-layer="CheckButton" data-state="not_pressed" className="Checkbutton" style={{left: 32, top: 32, position: 'absolute'}}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.75" y="1.75" width="18.5" height="18.5" stroke="black" stroke-width="1.5"/>
                </svg>
              </div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>5678AC</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>СЖЗ Возврат Альфа Банк</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>20.09.2025</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>5</div>
            </div>
            <div data-layer="Text container" className="TextContainer" style={{width: 180, height: 19, overflow: 'hidden', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 10, display: 'inline-flex'}}>
              <div data-layer="Label" className="Label" style={{width: 300, justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>На исполнении</div>
            </div>
          </div>
          <div data-layer="Open button" className="OpenButton" style={{width: 85, height: 85, left: 1087, top: 0, position: 'absolute', background: '#FBF9F9', overflow: 'hidden'}}>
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
        <div data-layer="Label" className="Label" style={{flex: '1 1 0', textAlign: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', color: 'black', fontSize: 16, fontFamily: 'Inter', fontWeight: '500', wordWrap: 'break-word', textAlign: 'left'}}>10 из 200</div>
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

export default Orders;