import{a as y,i as x,n as L,r as S,t as A}from"./chunk-BAo2XTMg.js";import{n as xt,t as Zt}from"./chunk-B-XHZ_cI.js";import"./chunk-Bs5l_fXx.js";import"./chunk-CyLBbvwc.js";import"./chunk-BnBD2BSL.js";import"./chunk-Bkvabiwy.js";import"./chunk-DFRFjxA2.js";import{$r as aT,A as ln,Aa as xm,Ar as W,Bi as lT,Br as Ym,Bt as A2,Ca as wB,Da as x2,Dr as Vb,Ea as wm,Er as V_,Fa as zo,Fr as Wy,Ft as $b,Gi as ma,Ht as AU,Ia as zy,Ii as k_,Ir as Xn,J as E,Jt as B_,K as X,Ki as mo,Kr as Zs,Lt as $o,Mi as jm,Nr as Wf,O as hn,Oa as xH,Oi as iT,Pn as MH,Pt as $S,Qi as p_,Qr as aS,Qt as CT,Si as g,Sr as Uy,T as Tt,Ta as wS,Tr as VS,Un as Om,Ur as ZT,Vr as Yt,Wi as m_,Wn as P,Wt as Ae,X as ne,Xi as pS,Y as k,Yn as QS,Yr as _H,Yt as Bm,Zt as CB,_i as fS,_n as Hy,aa as ry,ai as bS,at as m$1,b as m$3,bi as fd,br as Um,cr as Sh,ct as F,da as tb,en as D,ft as m,gi as fH,gn as Hu,hn as Hm,hr as U,ia as rp,ii as bB,in as ES,ir as S2,ja as y_,ji as j_,kr as Vw,li as ca,ln as Fm,lt as q,mr as Tm,nn as DS,nr as Rr,oa as sT,oi as ba,or as SS,pa as u2,pr as TS,qi as nd,rn as EB,s as ie,sn as FH,tr as Rm,un as Fu,ur as T,v as xe,vr as UH,vt as m$2,wi as hM,xr as Ut,yr as Uf,zi as lS,zn as Ns,zr as YT,zt as $u}from"./main-LIKQR2UW.js";var to=`
/* For ngx-prime */
.p-treetable {
    position: relative;
}

.p-treetable table {
    border-collapse: collapse;
    width: 100%;
    table-layout: fixed;
}

.p-treetable .p-sortable-column {
    cursor: pointer;
    user-select: none;
}

.p-treetable .p-sortable-column .p-column-title,
.p-treetable .p-sortable-column .p-sortable-column-icon,
.p-treetable .p-sortable-column .p-sortable-column-badge {
    vertical-align: middle;
}

.p-treetable-sort-icon {
    color: dt('treetable.sort.icon.color');
    font-size: dt('treetable.sort.icon.size');
    width: dt('treetable.sort.icon.size');
    height: dt('treetable.sort.icon.size');
    transition: color dt('treetable.transition.duration');
}

.p-treetable .p-sortable-column .p-sortable-column-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.p-treetable-auto-layout>.p-treetable-wrapper {
    overflow-x: auto;
}

.p-treetable-auto-layout>.p-treetable-wrapper>table {
    table-layout: auto;
}

.p-treetable-hoverable-rows .p-treetable-tbody>tr {
    cursor: pointer;
}

.p-treetable-toggler {
    cursor: pointer;
    user-select: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    overflow: hidden;
    position: relative;
}


/* Scrollable */
.p-treetable-scrollable-wrapper {
    position: relative;
}

.p-treetable-scrollable-header,
.p-treetable-scrollable-footer {
    overflow: hidden;
    flex-shrink: 0;
}

.p-treetable-scrollable-body {
    overflow: auto;
    position: relative;
}

.p-treetable-virtual-table {
    position: absolute;
}

/* Frozen Columns */
.p-treetable-frozen-view .p-treetable-scrollable-body {
    overflow: hidden;
}

.p-treetable-frozen-view>.p-treetable-scrollable-body>table>.p-treetable-tbody>tr>td:last-child {
    border-right: 0 none;
}

.p-treetable-unfrozen-view {
    position: absolute;
    top: 0;
}

/* Flex Scrollable */
.p-treetable-flex-scrollable {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
}

.p-treetable-flex-scrollable .p-treetable-scrollable-wrapper,
.p-treetable-flex-scrollable .p-treetable-scrollable-view {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
}

.p-treetable-flex-scrollable .p-treetable-virtual-scrollable-body {
    flex: 1;
}

/* Resizable */
.p-treetable-resizable>.p-treetable-wrapper {
    overflow-x: auto;
}

.p-treetable-resizable .p-treetable-thead>tr>th,
.p-treetable-resizable .p-treetable-tfoot>tr>td,
.p-treetable-resizable .p-treetable-tbody>tr>td {
    overflow: hidden;
}

.p-treetable-resizable .p-resizable-column {
    background-clip: padding-box;
    position: relative;
}

.p-treetable-resizable-fit .p-resizable-column:last-child .p-column-resizer {
    display: none;
}

.p-treetable .p-column-resizer {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    margin: 0;
    width: dt('treetable.column.resizer.width');
    height: 100%;
    padding: 0px;
    cursor: col-resize;
    border: 1px solid transparent;
}

.p-treetable .p-column-resizer-helper {
    width: dt('treetable.resize.indicator.width');
    position: absolute;
    z-index: 10;
    display: none;
    background: dt('treetable.resize.indicator.color');
}

.p-treetable .p-row-editor-init,
.p-treetable .p-row-editor-save,
.p-treetable .p-row-editor-cancel {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
}


/* Reorder */
.p-treetable-reorder-indicator-up,
.p-treetable-reorder-indicator-down {
    position: absolute;
    display: none;
}

[ttReorderableColumn] {
    cursor: move;
}

/* Loader */
.p-treetable-mask {
    position: absolute !important;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
}

.p-treetable-loading-icon {
    font-size: dt('treetable.loading.icon.size');
    width: dt('treetable.loading.icon.size');
    height: dt('treetable.loading.icon.size');
}

/* Virtual Scroll */
.p-treetable .p-scroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    top: 0;
    left: 0;
}

.p-treetable .p-paginator-top {
    border-color: dt('treetable.paginator.top.border.color');
    border-style: solid;
    border-width: dt('treetable.paginator.top.border.width');
}

.p-treetable .p-paginator-bottom {
    border-color: dt('treetable.paginator.bottom.border.color');
    border-style: solid;
    border-width: dt('treetable.paginator.bottom.border.width');
}

.p-treetable .p-treetable-header {
    background: dt('treetable.header.background');
    color: dt('treetable.header.color');
    border-color: dt('treetable.header.border.color');
    border-style: solid;
    border-width: dt('treetable.header.border.width');
    padding: dt('treetable.header.padding');
    font-weight: dt('treetable.column.title.font.weight');
}

.p-treetable .p-treetable-footer {
    background: dt('treetable.footer.background');
    color: dt('treetable.footer.color');
    border-color: dt('treetable.footer.border.color');
    border-style: solid;
    border-width: dt('treetable.footer.border.width');
    padding: dt('treetable.footer.padding');
    font-weight: dt('treetable.column.footer.font.weight');
}

.p-treetable .p-treetable-thead>tr>th {
    padding: dt('treetable.header.cell.padding');
    background: dt('treetable.header.cell.background');
    border-color: dt('treetable.header.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    color: dt('treetable.header.cell.color');
    font-weight: dt('treetable.column.title.font.weight');
    text-align: start;
    transition: background dt('treetable.transition.duration'), color dt('treetable.transition.duration'), border-color dt('treetable.transition.duration'),
            outline-color dt('treetable.transition.duration'), box-shadow dt('treetable.transition.duration');
}

.p-treetable .p-treetable-tfoot>tr>td {
    text-align: start;
    padding: dt('treetable.footer.cell.padding');
    border-color: dt('treetable.footer.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    color: dt('treetable.footer.cell.color');
    background: dt('treetable.footer.cell.background');
    font-weight: dt('treetable.column.footer.font.weight');
}

.p-treetable .p-sortable-column {
    cursor: pointer;
    user-select: none;
    outline-color: transparent;
    vertical-align: middle;
}

.p-treetable .p-sortable-column .p-sortable-column-icon {
    color: dt('treetable.sort.icon.color');
    transition: color dt('treetable.transition.duration');
}


.p-treetable .p-sortable-column:not(.p-treetable-column-sorted):hover {
    background: dt('treetable.header.cell.hover.background');
    color: dt('treetable.header.cell.hover.color');
}

.p-treetable .p-sortable-column:not(.p-treetable-column-sorted):hover .p-treetable-sort-icon {
    color: dt('treetable.sort.icon.hover.color');
}

.p-treetable .p-sortable-column.p-treetable-column-sorted {
    background: dt('treetable.header.cell.selected.background');
    color: dt('treetable.header.cell.selected.color');
}

.p-treetable .p-sortable-column.p-treetable-column-sorted .p-treetable-sort-icon {
    color: dt('treetable.header.cell.selected.color');
}

.p-treetable .p-sortable-column:focus-visible {
    box-shadow: dt('treetable.header.cell.focus.ring.shadow');
    outline: dt('treetable.header.cell.focus.ring.width') dt('treetable.header.cell.focus.ring.style') dt('treetable.header.cell.focus.ring.color');
    outline-offset: dt('treetable.header.cell.focus.ring.offset');
}

.p-treetable-hoverable .p-treetable-selectable-row {
    cursor: pointer;
}

.p-treetable .p-treetable-tbody > tr {
    outline-color: transparent;
    background: dt('treetable.row.background');
    color: dt('treetable.row.color');
}

.p-treetable .p-treetable-tbody>tr>td {
    text-align: start;
    border-color: dt('treetable.body.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    padding: dt('treetable.body.cell.padding');
}

.p-treetable .p-treetable-tbody>tr>td .p-treetable-toggler {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
    width: dt('treetable.node.toggle.button.size');
    height: dt('treetable.node.toggle.button.size');
    color: dt('treetable.node.toggle.button.color');
    border: 0 none;
    background: transparent;
    cursor: pointer;
    border-radius: dt('treetable.node.toggle.button.border.radius');
    transition: background dt('treetable.transition.duration'), color dt('treetable.transition.duration'), border-color dt('treetable.transition.duration'),
            outline-color dt('treetable.transition.duration'), box-shadow dt('treetable.transition.duration');
    outline-color: transparent;
    user-select: none;
}

.p-treetable .p-treetable-tbody>tr>td .p-treetable-toggler:enabled:hover {
    color: dt('treetable.node.toggle.button.hover.color');
    background: dt('treetable.node.toggle.button.hover.background');
}

.p-treetable .p-treetable-tbody>tr>tr.treetable-row-selected .p-treetable-toggler:hover {
    background: dt('treetable.node.toggle.button.selected.hover.background');
    color: dt('treetable.node.toggle.button.selected.hover.color');
}

.p-treetable .p-treetable-tbody>tr>td .p-treetable-toggler:focus-visible {
    box-shadow: dt('treetable.node.toggle.button.focus.ring.shadow');
    outline: dt('treetable.node.toggle.button.focus.ring.width') dt('treetable.node.toggle.button.focus.ring.style') dt('treetable.node.toggle.button.focus.ring.color');
    outline-offset: dt('treetable.node.toggle.button.focus.ring.offset');
}


.p-treetable .p-treetable-tbody>tr.p-treetable-row-selected {
    background: dt('treetable.row.selected.background');
    color: dt('treetable.row.selected.color');
}

.p-treetable-tbody > tr:focus-visible,
.p-treetable-tbody > tr.p-treetable-contextmenu-row-selected {
    box-shadow: dt('treetable.row.focus.ring.shadow');
    outline: dt('treetable.row.focus.ring.width') dt('treetable.row.focus.ring.style') dt('treetable.row.focus.ring.color');
    outline-offset: dt('treetable.row.focus.ring.offset');
}

.p-treetable .p-treetable-tbody>tr.p-treetable-row-selected .p-treetable-toggler {
    color: inherit;
}

.p-treetable .p-treetable-tbody>tr.p-treetable-row-selected .p-treetable-toggler:hover {
    background: dt('treetable.node.toggle.button.selected.hover.background');
    color: dt('treetable.node.toggle.button.selected.hover.color');
}

.p-treetable.p-treetable-hoverable-rows .p-treetable-tbody>tr:not(.p-treetable-row-selected):hover {
    background: dt('treetable.row.hover.background');
    color: dt('treetable.row.hover.color');
}

.p-treetable-gridlines .p-treetable-header {
    border-width: 1px 1px 0 1px;
}

.p-treetable-gridlines .p-treetable-footer {
    border-width: 0 1px 1px 1px;
}

.p-treetable-gridlines .p-treetable-paginator-top {
    border-width: 1px 1px 0 1px;
}

.p-treetable-gridlines .p-treetable-paginator-bottom {
    border-width: 0 1px 1px 1px;
}

.p-treetable-gridlines .p-treetable-thead > tr > th {
    border-width: 1px 0 1px 1px;
}

.p-treetable-gridlines .p-treetable-thead > tr > th:last-child {
    border-width: 1px;
}

.p-treetable-gridlines .p-treetable-tbody > tr > td {
    border-width: 1px 0 0 1px;
}

.p-treetable-gridlines .p-treetable-tbody > tr > td:last-child {
    border-width: 1px 1px 0 1px;
}

.p-treetable-gridlines .p-treetable-tbody > tr:last-child > td {
    border-width: 1px 0 1px 1px;
}

.p-treetable-gridlines .p-treetable-tbody > tr:last-child > td:last-child {
    border-width: 1px;
}

.p-treetable-gridlines .p-treetable-tfoot > tr > td {
    border-width: 1px 0 1px 1px;
}

.p-treetable-gridlines .p-treetable-tfoot > tr > td:last-child {
    border-width: 1px 1px 1px 1px;
}

.p-treetable.p-treetable-gridlines .p-treetable-thead + .p-treetable-tfoot > tr > td {
    border-width: 0 0 1px 1px;
}

.p-treetable.p-treetable-gridlines .p-treetable-thead + .p-treetable-tfoot > tr > td:last-child {
    border-width: 0 1px 1px 1px;
}

.p-treetable.p-treetable-gridlines:has(.p-treetable-thead):has(.p-treetable-tbody) .p-treetable-tbody > tr > td {
    border-width: 0 0 1px 1px;
}

.p-treetable.p-treetable-gridlines:has(.p-treetable-thead):has(.p-treetable-tbody) .p-treetable-tbody > tr > td:last-child {
    border-width: 0 1px 1px 1px;
}

.p-treetable.p-treetable-gridlines:has(.p-treetable-tbody):has(.p-treetable-tfoot) .p-treetable-tbody > tr:last-child > td {
    border-width: 0 0 0 1px;
}

.p-treetable.p-treetable-gridlines:has(.p-treetable-tbody):has(.p-treetable-tfoot) .p-treetable-tbody > tr:last-child > td:last-child {
    border-width: 0 1px 0 1px;
}

.p-treetable.p-treetable-sm .p-treetable-header {
    padding: 0.65625rem 0.875rem;
}

.p-treetable.p-treetable-sm .p-treetable-thead>tr>th {
    padding: 0.375rem 0.5rem;
}

.p-treetable.p-treetable-sm .p-treetable-tbody>tr>td {
    padding: 0.375rem 0.5rem;
}

.p-treetable.p-treetable-sm .p-treetable-tfoot>tr>td {
    padding: 0.375rem 0.5rem;
}

.p-treetable.p-treetable-sm .p-treetable-footer {
    padding: 0.375rem 0.5rem;
}

.p-treetable.p-treetable-lg .p-treetable-header {
    padding: 0.9375rem 1.25rem;
}

.p-treetable.p-treetable-lg .p-treetable-thead>tr>th {
    padding: 0.9375rem 1.25rem;
}

.p-treetable.p-treetable-lg .p-treetable-tbody>tr>td {
    padding: 0.9375rem 1.25rem;
}

.p-treetable.p-treetable-lg .p-treetable-tfoot>tr>td {
    padding: 0.9375rem 1.25rem;
}

.p-treetable.p-treetable-lg .p-treetable-footer {
    padding: 0.9375rem 1.25rem;
}

p-treetabletoggler + p-treetablecheckbox .p-checkbox,
p-treetable-toggler + p-treetable-checkbox .p-checkbox,
p-tree-table-toggler + p-tree-table-checkbox .p-checkbox {
    vertical-align: middle;
}

p-treetabletoggler + p-treetablecheckbox + span,
p-treetable-toggler + p-treetable-checkbox + span,
p-tree-table-toggler + p-tree-table-checkbox + span {
    vertical-align: middle;
}

p-treetable-sort-icon {
    display: inline-flex;
    align-items: center;
    gap: dt('treetable.header.cell.gap');
}
`;var io={root:({instance:d})=>[`p-treetable p-component`,{"p-treetable-gridlines":d.showGridlines(),"p-treetable-hoverable-rows":d.rowHover()||d.selectionMode()===`single`||d.selectionMode()===`multiple`,"p-treetable-auto-layout":d.autoLayout(),"p-treetable-resizable":d.resizableColumns(),"p-treetable-resizable-fit":d.resizableColumns()&&d.columnResizeMode()===`fit`,"p-treetable-flex-scrollable":d.scrollable()&&d.scrollHeight()===`flex`}],loading:`p-treetable-loading`,mask:`p-treetable-mask p-overlay-mask`,loadingIcon:`p-treetable-loading-icon`,header:`p-treetable-header`,pcPaginator:({instance:d})=>[`p-treetable-paginator-`+d.paginatorPosition(),d.paginatorStyleClass()],tableContainer:`p-treetable-table-container`,table:({instance:d})=>({"p-treetable-table":!0,"p-treetable-scrollable-table":d.scrollable(),"p-treetable-resizable-table":d.resizableColumns(),"p-treetable-resizable-table-fit":d.resizableColumns()&&d.columnResizeMode()===`fit`}),thead:`p-treetable-thead`,sortableColumn:({instance:d})=>({"p-sortable-column":d.isEnabled(),"p-treetable-column-sorted":d.sorted}),sortableColumnIcon:`p-treetable-sort-icon`,sortableColumnBadge:`p-sortable-column-badge`,columnResizer:`p-treetable-column-resizer`,columnHeaderContent:`p-treetable-column-header-content`,columnTitle:`p-treetable-column-title`,sortIcon:`p-treetable-sort-icon`,pcSortBadge:`p-treetable-sort-badge`,tbody:`p-treetable-tbody`,row:({instance:d})=>({"p-treetable-row-selected":d.selected}),contextMenuRow:({instance:d})=>({"p-treetable-contextmenu-row-selected":d.selected}),toggler:`p-treetable-toggler`,nodeToggleButton:`p-treetable-node-toggle-button`,nodeToggleIcon:`p-treetable-node-toggle-icon`,pcNodeCheckbox:`p-treetable-node-checkbox`,tfoot:`p-treetable-tfoot`,footerCell:({instance:d})=>({"p-treetable-frozen-column":d.columnProp(`frozen`)}),footer:`p-treetable-footer`,columnResizeIndicator:`p-treetable-column-resize-indicator`,wrapper:`p-treetable-wrapper`,scrollableWrapper:`p-treetable-scrollable-wrapper`,scrollableView:`p-treetable-scrollable-view`,frozenView:`p-treetable-frozen-view`,columnResizerHelper:`p-column-resizer-helper`,reorderIndicatorUp:`p-treetable-reorder-indicator-up`,reorderIndicatorDown:`p-treetable-reorder-indicator-down`,scrollableHeader:`p-treetable-scrollable-header`,scrollableHeaderBox:`p-treetable-scrollable-header-box`,scrollableHeaderTable:`p-treetable-scrollable-header-table`,scrollableBody:`p-treetable-scrollable-body`,scrollableFooter:`p-treetable-scrollable-footer`,scrollableFooterBox:`p-treetable-scrollable-footer-box`,scrollableFooterTable:`p-treetable-scrollable-footer-table`};var J=(()=>{class d extends Rr{name=`treetable`;style=to;classes=io;static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(d)))(o||d)}})();static ɵprov=P({token:d,factory:d.ɵfac})}return d})();var oo=new T(`TREETABLE_INSTANCE`);var ve=(()=>{class d{sortSource=new W;selectionSource=new W;contextMenuSource=new W;uiUpdateSource=new W;totalRecordsSource=new W;sortSource$=this.sortSource.asObservable();selectionSource$=this.selectionSource.asObservable();contextMenuSource$=this.contextMenuSource.asObservable();uiUpdateSource$=this.uiUpdateSource.asObservable();totalRecordsSource$=this.totalRecordsSource.asObservable();onSort(e){this.sortSource.next(e)}onSelectionChange(){this.selectionSource.next(null)}onContextMenu(e){this.contextMenuSource.next(e)}onUIUpdate(e){this.uiUpdateSource.next(e)}onTotalRecordsChange(e){this.totalRecordsSource.next(e)}static ɵfac=function(t){return new(t||d)};static ɵprov=P({token:d,factory:d.ɵfac})}return d})();var ee=(()=>{class d extends AU{componentName=`TreeTable`;_componentStyle=g(J);bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}columns=Yt();styleClass=Yt();tableStyle=Yt();tableStyleClass=Yt();autoLayout=Yt(void 0,{transform:YT});lazy=Yt(!1,{transform:YT});lazyLoadOnInit=Yt(!0,{transform:YT});paginator=Yt(void 0,{transform:YT});rows=Yt(void 0,{transform:ZT});first=Yt(0,{transform:ZT});pageLinks=Yt(5,{transform:ZT});rowsPerPageOptions=Yt();alwaysShowPaginator=Yt(!0,{transform:YT});paginatorPosition=Yt(`bottom`);paginatorStyleClass=Yt();paginatorDropdownAppendTo=Yt();currentPageReportTemplate=Yt(`{currentPage} of {totalPages}`);showCurrentPageReport=Yt(void 0,{transform:YT});showJumpToPageDropdown=Yt(void 0,{transform:YT});showFirstLastIcon=Yt(!0,{transform:YT});showPageLinks=Yt(!0,{transform:YT});defaultSortOrder=Yt(1,{transform:ZT});sortMode=Yt(`single`);resetPageOnSort=Yt(!0,{transform:YT});customSort=Yt(void 0,{transform:YT});selectionMode=Yt();contextMenuSelection=Yt();contextMenuSelectionMode=Yt(`separate`);dataKey=Yt();metaKeySelection=Yt(!1,{transform:YT});compareSelectionBy=Yt(`deepEquals`);rowHover=Yt(void 0,{transform:YT});loading=Yt(void 0,{transform:YT});loadingIcon=Yt();showLoader=Yt(!0,{transform:YT});scrollable=Yt(void 0,{transform:YT});scrollHeight=Yt();virtualScroll=Yt(void 0,{transform:YT});virtualScrollItemSize=Yt(void 0,{transform:ZT});virtualScrollOptions=Yt();virtualScrollDelay=Yt(150,{transform:ZT});frozenWidth=Yt();frozenColumns=Yt();resizableColumns=Yt(void 0,{transform:YT});columnResizeMode=Yt(`fit`);reorderableColumns=Yt(void 0,{transform:YT});contextMenu=Yt();rowTrackBy=Yt((e,t)=>t);filters=Yt({});globalFilterFields=Yt();filterDelay=Yt(300,{transform:ZT});filterMode=Yt(`lenient`);filterLocale=Yt();paginatorLocale=Yt();totalRecords=Yt(0);sortField=Yt();sortOrder=Yt(1);multiSortMeta=Yt();selection=Yt();value=Yt([]);virtualRowHeight=Yt(28);selectionKeys=Yt();showGridlines=Yt(!1,{transform:YT});selectionChange=EB();contextMenuSelectionChange=EB();onFilter=EB();onNodeExpand=EB();onNodeCollapse=EB();onPage=EB();onSort=EB();onLazyLoad=EB();sortFunction=EB();onColResize=EB();onColReorder=EB();onNodeSelect=EB();onNodeUnselect=EB();onContextMenuSelect=EB();onHeaderCheckboxToggle=EB();onEditInit=EB();onEditComplete=EB();onEditCancel=EB();selectionKeysChange=EB();resizeHelperViewChild=CB(`resizeHelper`);reorderIndicatorUpViewChild=CB(`reorderIndicatorUp`);reorderIndicatorDownViewChild=CB(`reorderIndicatorDown`);tableViewChild=CB(`table`);scrollableViewChild=CB(`scrollableView`);scrollableFrozenViewChild=CB(`scrollableFrozenView`);_value=[];_virtualRowHeight=28;_selectionKeys;serializedValue;_totalRecords=0;_multiSortMeta;_sortField;_sortOrder=1;_first=0;_rows;_filters={};_contextMenuSelection;filteredNodes;filterTimeout;_colGroupTemplate=bB(`colgroup`,{descendants:!1});colGroupTemplate;_captionTemplate;captionTemplate;_headerTemplate=bB(`header`,{descendants:!1});headerTemplate;_bodyTemplate=bB(`body`,{descendants:!1});bodyTemplate;_footerTemplate;footerTemplate;_summaryTemplate;summaryTemplate;_emptyMessageTemplate=bB(`emptymessage`,{descendants:!1});emptyMessageTemplate;_paginatorLeftTemplate=bB(`paginatorleft`,{descendants:!1});paginatorLeftTemplate;_paginatorRightTemplate=bB(`paginatorright`,{descendants:!1});paginatorRightTemplate;_paginatorDropdownItemTemplate=bB(`paginatordropdownitem`,{descendants:!1});paginatorDropdownItemTemplate;_frozenHeaderTemplate=bB(`frozenheader`,{descendants:!1});frozenHeaderTemplate;_frozenBodyTemplate=bB(`frozenbody`,{descendants:!1});frozenBodyTemplate;_frozenFooterTemplate=bB(`frozenfooter`,{descendants:!1});frozenFooterTemplate;_frozenColGroupTemplate=bB(`frozencolgroup`,{descendants:!1});frozenColGroupTemplate;_loadingIconTemplate;loadingIconTemplate;_reorderIndicatorUpIconTemplate=bB(`reorderindicatorupicon`,{descendants:!1});reorderIndicatorUpIconTemplate;_reorderIndicatorDownIconTemplate=bB(`reorderindicatordownicon`,{descendants:!1});reorderIndicatorDownIconTemplate;_sortIconTemplate;sortIconTemplate;_checkboxIconTemplate;checkboxIconTemplate;_headerCheckboxIconTemplate;headerCheckboxIconTemplate;_togglerIconTemplate=bB(`togglericon`,{descendants:!1});togglerIconTemplate;_paginatorFirstPageLinkIconTemplate;paginatorFirstPageLinkIconTemplate;_paginatorLastPageLinkIconTemplate;paginatorLastPageLinkIconTemplate;_paginatorPreviousPageLinkIconTemplate;paginatorPreviousPageLinkIconTemplate;_paginatorNextPageLinkIconTemplate;paginatorNextPageLinkIconTemplate;_loaderTemplate;loaderTemplate;lastResizerHelperX;reorderIconWidth;reorderIconHeight;draggedColumn;dropPosition;preventSelectionSetterPropagation;_selection;selectedKeys={};rowTouched;editingCell;editingCellData;editingCellField;editingCellClick;documentEditListener;initialized;toggleRowIndex;onInit(){this.lazy()&&this.lazyLoadOnInit()&&!this.virtualScroll()&&this.onLazyLoad.emit(this.createLazyLoadMetadata()),this.initialized=!0}templates=wB(A2);onAfterContentInit(){this.templates().forEach(e=>{switch(e.getType()){case`caption`:this.captionTemplate=e.template;break;case`header`:this.headerTemplate=e.template;break;case`body`:this.bodyTemplate=e.template;break;case`footer`:this.footerTemplate=e.template;break;case`summary`:this.summaryTemplate=e.template;break;case`colgroup`:this.colGroupTemplate=e.template;break;case`emptymessage`:this.emptyMessageTemplate=e.template;break;case`paginatorleft`:this.paginatorLeftTemplate=e.template;break;case`paginatorright`:this.paginatorRightTemplate=e.template;break;case`paginatordropdownitem`:this.paginatorDropdownItemTemplate=e.template;break;case`frozenheader`:this.frozenHeaderTemplate=e.template;break;case`frozenbody`:this.frozenBodyTemplate=e.template;break;case`frozenfooter`:this.frozenFooterTemplate=e.template;break;case`frozencolgroup`:this.frozenColGroupTemplate=e.template;break;case`loadingicon`:this.loadingIconTemplate=e.template;break;case`reorderindicatorupicon`:this.reorderIndicatorUpIconTemplate=e.template;break;case`reorderindicatordownicon`:this.reorderIndicatorDownIconTemplate=e.template;break;case`sorticon`:this.sortIconTemplate=e.template;break;case`checkboxicon`:this.checkboxIconTemplate=e.template;break;case`headercheckboxicon`:this.headerCheckboxIconTemplate=e.template;break;case`togglericon`:this.togglerIconTemplate=e.template;break;case`paginatorfirstpagelinkicon`:this.paginatorFirstPageLinkIconTemplate=e.template;break;case`paginatorlastpagelinkicon`:this.paginatorLastPageLinkIconTemplate=e.template;break;case`paginatorpreviouspagelinkicon`:this.paginatorPreviousPageLinkIconTemplate=e.template;break;case`paginatornextpagelinkicon`:this.paginatorNextPageLinkIconTemplate=e.template;break;case`loader`:this.loaderTemplate=e.template}})}filterService=g(S2);tableService=g(ve);zone=g(Ae);_prevValue;_prevSortField;_prevSortOrder;_prevMultiSortMeta;_prevSelection;constructor(){super(),Ut(()=>{this._totalRecords=this.totalRecords(),this.tableService.onTotalRecordsChange(this._totalRecords)}),Ut(()=>{this._virtualRowHeight=this.virtualRowHeight(),console.log(`The virtualRowHeight property is deprecated, use virtualScrollItemSize property instead.`)}),Ut(()=>{this._selectionKeys=this.selectionKeys(),this.selectionKeysChange.emit(this._selectionKeys)}),Ut(()=>{this._first=this.first()}),Ut(()=>{this._rows=this.rows()}),Ut(()=>{this._filters=this.filters()}),Ut(()=>{this._contextMenuSelection=this.contextMenuSelection()}),Ut(()=>{let e=this.value(),t=this.sortField(),o=this.sortOrder(),n=this.multiSortMeta(),a=this.selection(),c=this._prevValue!==e,p=this._prevSortField!==t,s=this._prevSortOrder!==o,h=this._prevMultiSortMeta!==n,u=this._prevSelection!==a;if(c){if(this._value=e,!this.lazy()){this._totalRecords=this._value?this._value.length:0,this.tableService.onTotalRecordsChange(this._totalRecords);let B=this.sortMode();B==`single`&&this._sortField?this.sortSingle():B==`multiple`&&this._multiSortMeta?this.sortMultiple():this.hasFilter()&&this._filter()}this.updateSerializedValue(),this.tableService.onUIUpdate(this._value)}let y=this.lazy(),T=this.sortMode();p&&(this._sortField=t,(!y||this.initialized)&&T===`single`&&this.sortSingle()),s&&(this._sortOrder=o,(!y||this.initialized)&&T===`single`&&this.sortSingle()),h&&(this._multiSortMeta=n,T===`multiple`&&this.sortMultiple()),u&&(this._selection=a,this.preventSelectionSetterPropagation||(this.updateselectedKeys(),this.tableService.onSelectionChange()),this.preventSelectionSetterPropagation=!1),this._prevValue=e,this._prevSortField=t,this._prevSortOrder=o,this._prevMultiSortMeta=n,this._prevSelection=a})}updateSerializedValue(){this.serializedValue=[],this.paginator()?this.serializePageNodes():this.serializeNodes(null,this.filteredNodes||this._value,0,!0)}serializeNodes(e,t,o,n){if(t&&t.length)for(let a of t){a.parent=e;let c={node:a,parent:e,level:o,visible:n&&(e?e.expanded:!0)};this.serializedValue.push(c),c.visible&&a.expanded&&this.serializeNodes(a,a.children,o+1,c.visible)}}serializePageNodes(){let e=this.filteredNodes||this._value;if(this.serializedValue=[],e&&e.length){let t=this.lazy()?0:this._first;for(let o=t;o<t+this._rows;o++){let n=e[o];n&&(this.serializedValue.push({node:n,parent:null,level:0,visible:!0}),this.serializeNodes(n,n.children,1,!0))}}}updateselectedKeys(){let e=this.dataKey();if(e&&this._selection)if(this.selectedKeys={},Array.isArray(this._selection))for(let t of this._selection)this.selectedKeys[String(ba(t.data,e))]=1;else this.selectedKeys[String(ba(this._selection.data,e))]=1}onPageChange(e){this._first=e.first,this._rows=e.rows,this.lazy()?this.onLazyLoad.emit(this.createLazyLoadMetadata()):this.serializePageNodes(),this.onPage.emit({first:this._first,rows:this._rows}),this.tableService.onUIUpdate(this._value),this.scrollable()&&this.resetScrollTop()}sort(e){let t=e.originalEvent,o=this.sortMode(),n=this.scrollable(),a=this.resetPageOnSort();if(o===`single`&&(this._sortOrder=this._sortField===e.field?this._sortOrder*-1:this.defaultSortOrder(),this._sortField=e.field,this.sortSingle(),a&&n&&this.resetScrollTop()),o===`multiple`){let c=t.metaKey||t.ctrlKey,p=this.getSortMeta(e.field);p?c?p.order=p.order*-1:(this._multiSortMeta=[{field:e.field,order:p.order*-1}],a&&n&&this.resetScrollTop()):((!c||!this._multiSortMeta)&&(this._multiSortMeta=[],a&&n&&this.resetScrollTop()),this._multiSortMeta.push({field:e.field,order:this.defaultSortOrder()})),this.sortMultiple()}}sortSingle(){if(this._sortField&&this._sortOrder){this.lazy()?this.onLazyLoad.emit(this.createLazyLoadMetadata()):this._value&&(this.sortNodes(this._value),this.hasFilter()&&this._filter());let e={field:this._sortField,order:this._sortOrder};this.onSort.emit(e),this.tableService.onSort(e),this.updateSerializedValue()}}sortNodes(e){if(!(!e||e.length===0)){this.customSort()?this.sortFunction.emit({data:e,mode:this.sortMode(),field:this._sortField,order:this._sortOrder}):e.sort((t,o)=>{let n=ba(t.data,this._sortField),a=ba(o.data,this._sortField),c=0;return n==null&&a!=null?c=-1:n!=null&&a==null?c=1:n==null&&a==null?c=0:typeof n==`string`&&typeof a==`string`?c=n.localeCompare(a,void 0,{numeric:!0}):c=n<a?-1:n>a?1:0,this._sortOrder*c});for(let t of e)this.sortNodes(t.children)}}sortMultiple(){this._multiSortMeta&&(this.lazy()?this.onLazyLoad.emit(this.createLazyLoadMetadata()):this._value&&(this.sortMultipleNodes(this._value),this.hasFilter()&&this._filter()),this.onSort.emit({multisortmeta:this._multiSortMeta}),this.updateSerializedValue(),this.tableService.onSort(this._multiSortMeta))}sortMultipleNodes(e){if(!(!e||e.length===0)){this.customSort()?this.sortFunction.emit({data:this._value,mode:this.sortMode(),multiSortMeta:this._multiSortMeta}):e.sort((t,o)=>this.multisortField(t,o,this._multiSortMeta,0));for(let t of e)this.sortMultipleNodes(t.children)}}multisortField(e,t,o,n){if(zo(this._multiSortMeta)||zo(o[n]))return 0;let a=ba(e.data,o[n].field),c=ba(t.data,o[n].field),p=0;if(a==null&&c!=null?p=-1:a!=null&&c==null?p=1:a==null&&c==null&&(p=0),typeof a==`string`||a instanceof String){if(a.localeCompare&&a!=c)return o[n].order*a.localeCompare(c,void 0,{numeric:!0})}else p=a<c?-1:1;return a==c?o.length-1>n?this.multisortField(e,t,o,n+1):0:o[n].order*p}getSortMeta(e){if(this._multiSortMeta&&this._multiSortMeta.length){for(let t=0;t<this._multiSortMeta.length;t++)if(this._multiSortMeta[t].field===e)return this._multiSortMeta[t]}return null}isSorted(e){let t=this.sortMode();if(t===`single`)return this._sortField&&this._sortField===e;if(t===`multiple`){let o=!1;if(this._multiSortMeta){for(let n=0;n<this._multiSortMeta.length;n++)if(this._multiSortMeta[n].field==e){o=!0;break}}return o}}createLazyLoadMetadata(){let e=this._filters;return{first:this._first,rows:this._rows,sortField:this._sortField,sortOrder:this._sortOrder,filters:this._filters,globalFilter:e&&e.global?e.global.value:null,multiSortMeta:this._multiSortMeta,forceUpdate:()=>this.cd.detectChanges()}}onLazyItemLoad(e){this.onLazyLoad.emit(U(D(D({},this.createLazyLoadMetadata()),e),{rows:e.last-e.first}))}resetScrollTop(){this.virtualScroll()?this.scrollToVirtualIndex(0):this.scrollTo({top:0})}scrollToVirtualIndex(e){let t=this.scrollableViewChild();t&&t.scrollToVirtualIndex(e),this.scrollableFrozenViewChild()&&t.scrollToVirtualIndex(e)}scrollTo(e){let t=this.scrollableViewChild();t&&t.scrollTo(e),this.scrollableFrozenViewChild()&&t.scrollTo(e)}isEmpty(){let e=this.filteredNodes||this._value;return e==null||e.length==0}getBlockableElement(){return this.el.nativeElement.children[0]}onColumnResizeBegin(e){let t=B_(this.el?.nativeElement).left;this.lastResizerHelperX=e.pageX-t+this.el?.nativeElement.scrollLeft,e.preventDefault()}onColumnResize(e){let t=B_(this.el?.nativeElement).left;this.el?.nativeElement.setAttribute(`data-p-unselectable-text`,`true`),!this.$unstyled()&&zy(this.el.nativeElement,{"user-select":`none`}),this.resizeHelperViewChild().nativeElement.style.height=this.el?.nativeElement.offsetHeight+`px`,this.resizeHelperViewChild().nativeElement.style.top=`0px`,this.resizeHelperViewChild().nativeElement.style.left=e.pageX-t+this.el?.nativeElement.scrollLeft+`px`,this.resizeHelperViewChild().nativeElement.style.display=`block`}onColumnResizeEnd(e,t){let o=this.resizeHelperViewChild().nativeElement.offsetLeft-this.lastResizerHelperX,n=t.offsetWidth,a=n+o,c=t.style.minWidth||15;if(n+o>parseInt(c)){let p=this.columnResizeMode();if(p===`fit`){let s=t.nextElementSibling;for(;!s.offsetParent;)s=s.nextElementSibling;if(s){let h=s.offsetWidth-o,u=s.style.minWidth||15;if(a>15&&h>parseInt(u))if(this.scrollable()){let y=this.findParentScrollableView(t),T=xH(y,`[data-pc-section="scrollablebody"] table`)||xH(y,`[data-pc-name="virtualscroller"] table`),B=xH(y,`[data-pc-section="scrollableheadertable"]`),H=xH(y,`[data-pc-section="scrollablefootertable"]`),K=FH(t);this.resizeColGroup(B,K,a,h),this.resizeColGroup(T,K,a,h),this.resizeColGroup(H,K,a,h)}else t.style.width=a+`px`,s&&(s.style.width=h+`px`)}}else if(p===`expand`)if(this.scrollable()){let s=this.findParentScrollableView(t),h=xH(s,`[data-pc-section="scrollablebody"]`)||xH(s,`[data-pc-name="virtualscroller"]`),u=xH(s,`[data-pc-section="scrollableheader"]`),y=xH(s,`[data-pc-section="scrollablefooter"]`),T=xH(s,`[data-pc-section="scrollablebody"] table`)||xH(s,`[data-pc-name="virtualscroller"] table`),B=xH(s,`[data-pc-section="scrollableheadertable"]`),H=xH(s,`[data-pc-section="scrollablefootertable"]`);T.style.width=T.offsetWidth+o+`px`,B.style.width=B.offsetWidth+o+`px`,H&&(H.style.width=H.offsetWidth+o+`px`);let K=FH(t),te=t?T.offsetWidth+o:a,ie=t?B.offsetWidth+o:a,se=this.el?.nativeElement.offsetWidth>=te,de=(ue,ge,he,Ce)=>{ue&&ge&&(ue.style.width=Ce?he+Wy(h)+`px`:`auto`,ge.style.width=he+`px`)};de(h,T,te,se),de(u,B,ie,se),de(y,H,ie,se),this.resizeColGroup(B,K,a,null),this.resizeColGroup(T,K,a,null),this.resizeColGroup(H,K,a,null)}else{let s=this.tableViewChild();this.tableViewChild().nativeElement.style.width=s?.nativeElement.offsetWidth+o+`px`,t.style.width=a+`px`;let h=s?.nativeElement.style.width;this.el.nativeElement.style.width=h+`px`}this.onColResize.emit({element:t,delta:o})}this.resizeHelperViewChild().nativeElement.style.display=`none`,this.el.nativeElement.removeAttribute(`data-p-unselectable-text`),!this.$unstyled()&&(this.el.nativeElement.style[`user-select`]=``)}findParentScrollableView(e){if(e){let t=e.parentElement;for(;t&&!xH(t,`[data-pc-section="scrollableview"]`);)t=t.parentElement;return t}else return null}resizeColGroup(e,t,o,n){if(e){let a=e.children[0].nodeName===`COLGROUP`?e.children[0]:null;if(a){let c=a.children[t],p=c.nextElementSibling;c.style.width=o+`px`,p&&n&&(p.style.width=n+`px`)}else throw`Scrollable tables require a colgroup to support resizable columns`}}onColumnDragStart(e,t){this.reorderIconWidth=V_(this.reorderIndicatorUpViewChild()?.nativeElement),this.reorderIconHeight=j_(this.reorderIndicatorDownViewChild()?.nativeElement),this.draggedColumn=t,e.dataTransfer.setData(`text`,`b`)}onColumnDragEnter(e,t){if(this.reorderableColumns()&&this.draggedColumn&&t){e.preventDefault();let o=B_(this.el?.nativeElement),n=B_(t);if(this.draggedColumn!=t){let a=n.left-o.left,c=n.left+t.offsetWidth/2;this.reorderIndicatorUpViewChild().nativeElement.style.top=n.top-o.top-(this.reorderIconHeight-1)+`px`,this.reorderIndicatorDownViewChild().nativeElement.style.top=n.top-o.top+t.offsetHeight+`px`,e.pageX>c?(this.reorderIndicatorUpViewChild().nativeElement.style.left=a+t.offsetWidth-Math.ceil(this.reorderIconWidth/2)+`px`,this.reorderIndicatorDownViewChild().nativeElement.style.left=a+t.offsetWidth-Math.ceil(this.reorderIconWidth/2)+`px`,this.dropPosition=1):(this.reorderIndicatorUpViewChild().nativeElement.style.left=a-Math.ceil(this.reorderIconWidth/2)+`px`,this.reorderIndicatorDownViewChild().nativeElement.style.left=a-Math.ceil(this.reorderIconWidth/2)+`px`,this.dropPosition=-1),this.reorderIndicatorUpViewChild().nativeElement.style.display=`block`,this.reorderIndicatorDownViewChild().nativeElement.style.display=`block`}else e.dataTransfer.dropEffect=`none`}}onColumnDragLeave(e){this.reorderableColumns()&&this.draggedColumn&&(e.preventDefault(),this.reorderIndicatorUpViewChild().nativeElement.style.display=`none`,this.reorderIndicatorDownViewChild().nativeElement.style.display=`none`)}onColumnDrop(e,t){if(e.preventDefault(),this.draggedColumn){let o=m.indexWithinGroup(this.draggedColumn,`ttreorderablecolumn`),n=m.indexWithinGroup(t,`ttreorderablecolumn`),a=o!=n;if(a&&(n-o==1&&this.dropPosition===-1||o-n==1&&this.dropPosition===1)&&(a=!1),a&&n<o&&this.dropPosition===1&&(n=n+1),a&&n>o&&this.dropPosition===-1&&(n=n-1),a){let c=this.columns();u2(c,o,n),this.onColReorder.emit({dragIndex:o,dropIndex:n,columns:c})}this.reorderIndicatorUpViewChild().nativeElement.style.display=`none`,this.reorderIndicatorDownViewChild().nativeElement.style.display=`none`,this.draggedColumn.draggable=!1,this.draggedColumn=null,this.dropPosition=null}}handleRowClick(e){let t=e.originalEvent.target.nodeName;if(t==`INPUT`||t==`BUTTON`||t==`A`||UH(e.originalEvent.target))return;let o=this.selectionMode();if(o){this.preventSelectionSetterPropagation=!0;let n=e.rowNode,a=this.isSelected(n.node),c=this.rowTouched?!1:this.metaKeySelection(),p=this.dataKey(),s=p?String(ba(n.node.data,p)):null;if(c){let h=e.originalEvent,u=h.metaKey||h.ctrlKey;if(a&&u){if(this.isSingleSelectionMode())this._selection=null,this.selectedKeys={},this.selectionChange.emit(null);else{let y=this.findIndexInSelection(n.node);this._selection=this._selection.filter((T,B)=>B!=y),this.selectionChange.emit(this._selection),s&&delete this.selectedKeys[s]}this.onNodeUnselect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`})}else this.isSingleSelectionMode()?(this._selection=n.node,this.selectionChange.emit(n.node),s&&(this.selectedKeys={},this.selectedKeys[s]=1)):this.isMultipleSelectionMode()&&(u?this._selection=this._selection||[]:(this._selection=[],this.selectedKeys={}),this._selection=[...this._selection,n.node],this.selectionChange.emit(this._selection),s&&(this.selectedKeys[s]=1)),this.onNodeSelect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`,index:e.rowIndex})}else if(o===`single`)a?(this._selection=null,this.selectedKeys={},this.selectionChange.emit(this._selection),this.onNodeUnselect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`})):(this._selection=n.node,this.selectionChange.emit(this._selection),this.onNodeSelect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`,index:e.rowIndex}),s&&(this.selectedKeys={},this.selectedKeys[s]=1));else if(o===`multiple`)if(a){let h=this.findIndexInSelection(n.node);this._selection=this._selection.filter((u,y)=>y!=h),this.selectionChange.emit(this._selection),this.onNodeUnselect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`}),s&&delete this.selectedKeys[s]}else this._selection=this._selection?[...this._selection,n.node]:[n.node],this.selectionChange.emit(this._selection),this.onNodeSelect.emit({originalEvent:e.originalEvent,node:n.node,type:`row`,index:e.rowIndex}),s&&(this.selectedKeys[s]=1);this.tableService.onSelectionChange()}this.rowTouched=!1}handleRowTouchEnd(){this.rowTouched=!0}handleRowRightClick(e){if(this.contextMenu()){let t=e.rowNode.node,o=()=>{this.contextMenu().show(e.originalEvent),this.contextMenu().hideCallback=()=>{this._contextMenuSelection=null,this.contextMenuSelectionChange.emit(null),this.tableService.onContextMenu(null)}},n=this.contextMenuSelectionMode();if(n===`separate`)this._contextMenuSelection=t,this.contextMenuSelectionChange.emit(t),this.tableService.onContextMenu(t),o(),this.onContextMenuSelect.emit({originalEvent:e.originalEvent,node:t});else if(n===`joint`){this.preventSelectionSetterPropagation=!0;let a=this.isSelected(t),c=this.dataKey(),p=c?String(ba(t.data,c)):null;a||(this.isSingleSelectionMode()?(this._selection=t,this.selectionChange.emit(t)):this.isMultipleSelectionMode()&&(this._selection=[t],this.selectionChange.emit(this._selection)),p&&(this.selectedKeys[p]=1)),this._contextMenuSelection=t,this.contextMenuSelectionChange.emit(t),this.tableService.onContextMenu(t),o(),this.onContextMenuSelect.emit({originalEvent:e.originalEvent,node:t})}}}toggleNodeWithCheckbox(e){this._selection=this._selection||[],this.preventSelectionSetterPropagation=!0;let t=e.rowNode.node;this.isSelected(t)?(this.propagateSelectionDown(t,!1),e.rowNode.parent&&this.propagateSelectionUp(t.parent,!1),this.selectionChange.emit(this._selection),this.onNodeUnselect.emit({originalEvent:e,node:t})):(this.propagateSelectionDown(t,!0),e.rowNode.parent&&this.propagateSelectionUp(t.parent,!0),this.selectionChange.emit(this._selection),this.onNodeSelect.emit({originalEvent:e,node:t})),this.tableService.onSelectionChange()}toggleNodesWithCheckbox(e,t){let o=this.filteredNodes||this._value;this._selection=t&&o?o.slice():[],this.toggleAll(t),t||(this._selection=[],this.selectedKeys={}),this.preventSelectionSetterPropagation=!0,this.selectionChange.emit(this._selection),this.tableService.onSelectionChange(),this.onHeaderCheckboxToggle.emit({originalEvent:e,checked:t})}toggleAll(e){let t=this.filteredNodes||this._value;if(this._selectionKeys){if(t&&t.length){for(let o of t)this.propagateDown(o,e);this.selectionKeysChange.emit(this._selectionKeys)}}else if(t&&t.length)for(let o of t)this.propagateSelectionDown(o,e)}propagateSelectionUp(e,t){if(e.children&&e.children.length){let n=0,a=!1,c=this.dataKey(),p=c?String(ba(e.data,c)):null;for(let s of e.children)this.isSelected(s)?n++:s.partialSelected&&(a=!0);if(t&&n==e.children.length)this._selection=[...this._selection||[],e],e.partialSelected=!1,p&&(this.selectedKeys[p]=1);else{if(!t){let s=this.findIndexInSelection(e);s>=0&&(this._selection=this._selection.filter((h,u)=>u!=s),p&&delete this.selectedKeys[p])}a||n>0&&n!=e.children.length?e.partialSelected=!0:e.partialSelected=!1}}let o=e.parent;e.checked=t,o&&this.propagateSelectionUp(o,t)}propagateSelectionDown(e,t){let o=this.findIndexInSelection(e),n=this.dataKey(),a=n?String(ba(e.data,n)):null;if(t&&o==-1?(this._selection=[...this._selection||[],e],a&&(this.selectedKeys[a]=1)):!t&&o>-1&&(this._selection=this._selection.filter((c,p)=>p!=o),a&&delete this.selectedKeys[a]),e.partialSelected=!1,e.checked=t,e.children&&e.children.length)for(let c of e.children)this.propagateSelectionDown(c,t)}isSelected(e){if(e&&this._selection){let t=this.dataKey();return t?Object.prototype.hasOwnProperty.call(e,`checked`)?e.checked:this.selectedKeys[ba(e.data,t)]!==void 0:Array.isArray(this._selection)?this.findIndexInSelection(e)>-1:this.equals(e,this._selection)}return!1}isNodeSelected(e){return this.selectionMode()&&this._selectionKeys?this._selectionKeys[this.nodeKey(e)]?.checked===!0:!1}isNodePartialSelected(e){return this.selectionMode()&&this._selectionKeys?this._selectionKeys[this.nodeKey(e)]?.partialChecked===!0:!1}nodeKey(e){let t=this.dataKey();return ba(e,t)||ba(e?.data,t)}toggleCheckbox(e){let{rowNode:t,check:o,originalEvent:n}=e,a=t.node;this._selectionKeys?(this.propagateDown(a,o),a.parent&&this.propagateUp(a.parent,o),this.selectionKeysChange.emit(this._selectionKeys)):this.toggleNodeWithCheckbox({originalEvent:n,rowNode:t}),this.tableService.onSelectionChange()}propagateDown(e,t){if(t?this._selectionKeys[this.nodeKey(e)]={checked:!0,partialChecked:!1}:delete this._selectionKeys[this.nodeKey(e)],e.children&&e.children.length)for(let o of e.children)this.propagateDown(o,t)}propagateUp(e,t){let o=0,n=!1;for(let c of e.children)this._selectionKeys[this.nodeKey(c)]&&this._selectionKeys[this.nodeKey(c)].checked?o++:this._selectionKeys[this.nodeKey(c)]&&this._selectionKeys[this.nodeKey(c)].partialChecked&&(n=!0);t&&o===e.children.length?this._selectionKeys[this.nodeKey(e)]={checked:!0,partialChecked:!1}:(t||delete this._selectionKeys[this.nodeKey(e)],n||o>0&&o!==e.children.length?this._selectionKeys[this.nodeKey(e)]={checked:!1,partialChecked:!0}:this._selectionKeys[this.nodeKey(e)]={checked:!1,partialChecked:!1});let a=e.parent;a&&this.propagateUp(a,t)}findIndexInSelection(e){let t=-1;if(this._selection&&this._selection.length){for(let o=0;o<this._selection.length;o++)if(this.equals(e,this._selection[o])){t=o;break}}return t}isSingleSelectionMode(){return this.selectionMode()===`single`}isMultipleSelectionMode(){return this.selectionMode()===`multiple`}equals(e,t){return this.compareSelectionBy()===`equals`?fd(e,t):fd(e.data,t.data,this.dataKey())}filter(e,t,o){this.filterTimeout&&clearTimeout(this.filterTimeout);let n=this._filters;this.isFilterBlank(e)?n[t]&&delete n[t]:this._filters[t]={value:e,matchMode:o},this.filterTimeout=setTimeout(()=>{this._filter(),this.filterTimeout=null},this.filterDelay())}filterGlobal(e,t){this.filter(e,`global`,t)}isFilterBlank(e){return e!=null?!!(typeof e==`string`&&e.trim().length==0||Array.isArray(e)&&e.length==0):!0}_filter(){if(this.lazy())this.onLazyLoad.emit(this.createLazyLoadMetadata());else{if(!this._value)return;if(!this.hasFilter())this.filteredNodes=null,this.paginator()&&(this._totalRecords=this._value?this._value.length:0);else{let t,o=this._filters;if(o.global){let c=this.columns(),p=this.globalFilterFields();if(!c&&!p)throw new Error(`Global filtering requires dynamic columns or globalFilterFields to be defined.`);t=p||c}this.filteredNodes=[];let n=this.filterMode()===`strict`,a=!1;for(let c of this._value){let p=D({},c),s=!0,h=!1,u;for(let T in o)if(Object.prototype.hasOwnProperty.call(o,T)&&T!==`global`){let B=o[T],H=T,K=B.value,te=B.matchMode||`startsWith`;if(u={filterField:H,filterValue:K,filterConstraint:this.filterService.filters[te],isStrictMode:n},(n&&!(this.findFilteredNodes(p,u)||this.isFilterMatched(p,u))||!n&&!(this.isFilterMatched(p,u)||this.findFilteredNodes(p,u)))&&(s=!1),!s)break}if(o.global&&!h&&t){let T=D({},p),B;u={filterField:B,filterValue:o.global.value,filterConstraint:this.filterService.filters[o.global.matchMode],isStrictMode:n,globalFilterFieldsArray:t},(n&&(this.findFilteredNodes(T,u)||this.isFilterMatched(T,u))||!n&&(this.isFilterMatched(T,u)||this.findFilteredNodes(T,u)))&&(h=!0,p=T)}let y=s;o.global&&(y=s&&h),y&&this.filteredNodes.push(p),a=a||!s||h||s&&this.filteredNodes.length>0||!h&&this.filteredNodes.length===0}a||(this.filteredNodes=null),this.paginator()&&(this._totalRecords=this.filteredNodes?this.filteredNodes.length:this._value?this._value.length:0)}this.cd.markForCheck()}this._first=0;let e=this.filteredNodes||this._value;this.onFilter.emit({filters:this._filters,filteredValue:e}),this.tableService.onUIUpdate(e),this.updateSerializedValue(),this.scrollable()&&this.resetScrollTop()}findFilteredNodes(e,t){if(e){let o=!1;if(e.children){let n=[...e.children];e.children=[];for(let a of n){let c=D({},a);this.isFilterMatched(c,t)&&(o=!0,e.children.push(c))}}if(o)return!0}}isFilterMatched(e,t){let{filterField:o,filterValue:n,filterConstraint:a,isStrictMode:c,globalFilterFieldsArray:p}=t,s=!1,h=u=>a(ba(e.data,u),n,this.filterLocale());return s=p?.length?p.some(u=>h(u.field||u)):h(o),(!s||c&&!this.isNodeLeaf(e))&&(s=this.findFilteredNodes(e,{filterField:o,filterValue:n,filterConstraint:a,isStrictMode:c,globalFilterFieldsArray:p})||s),s}isNodeLeaf(e){return e.leaf===!1?!1:!(e.children&&e.children.length)}hasFilter(){let e=!0;for(let t in this._filters)if(Object.prototype.hasOwnProperty.call(this._filters,t)){e=!1;break}return!e}reset(){this._sortField=null,this._sortOrder=1,this._multiSortMeta=null,this.tableService.onSort(null),this.filteredNodes=null,this._filters={},this._first=0,this.lazy()?this.onLazyLoad.emit(this.createLazyLoadMetadata()):this._totalRecords=this._value?this._value.length:0}updateEditingCell(e,t,o){this.editingCell=e,this.editingCellData=t,this.editingCellField=o,this.bindDocumentEditListener()}isEditingCellValid(){return this.editingCell&&k_(this.editingCell,`.ng-invalid.ng-dirty`).length===0}bindDocumentEditListener(){this.documentEditListener||(this.documentEditListener=this.renderer.listen(this.document,`click`,()=>{this.editingCell&&!this.editingCellClick&&this.isEditingCellValid()&&(!this.$unstyled()&&Uy(this.editingCell,`p-cell-editing`),this.editingCell=null,this.onEditComplete.emit({field:this.editingCellField,data:this.editingCellData}),this.editingCellField=null,this.editingCellData=null,this.unbindDocumentEditListener()),this.editingCellClick=!1}))}unbindDocumentEditListener(){this.documentEditListener&&(this.documentEditListener(),this.documentEditListener=null)}onDestroy(){this.unbindDocumentEditListener(),this.editingCell=null,this.editingCellField=null,this.editingCellData=null,this.initialized=null}get dataP(){return this.cn({scrollable:this.scrollable(),"flex-scrollable":this.scrollable()&&this.scrollHeight()===`flex`,loading:this.loading(),empty:this.isEmpty()})}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=[`colgroup`],t=[`header`],o=[`body`],n=[`emptymessage`],a=[`paginatorleft`],c=[`paginatorright`],p=[`paginatordropdownitem`],s=[`frozenheader`],h=[`frozenbody`],u=[`frozenfooter`],y$1=[`frozencolgroup`],T=[`reorderindicatorupicon`],B=[`reorderindicatordownicon`],H=[`togglericon`],K=[`caption`],te=[`footer`],ie=[`summary`],se=[`loadingicon`],de=[`sorticon`],ue=[`checkboxicon`],ge=[`headercheckboxicon`],he=[`paginatorfirstpagelinkicon`],Ce=[`paginatorlastpagelinkicon`],Ee=[`paginatorpreviouspagelinkicon`],Le=[`paginatornextpagelinkicon`],Pe=[`loader`],Be=[`resizeHelper`],Fe=[`reorderIndicatorUp`],Re=[`reorderIndicatorDown`],Ve=[`table`],Oe=[`scrollableView`],C=[`scrollableFrozenView`],x=l=>({$implicit:l}),r=(l,f)=>({left:l,width:f}),W=(l,f)=>[l,f],k=l=>({width:l});function He(l,f){if(l&1&&Rm(0,`i`),l&2){let i=ES(2);$S(i.cn(i.cx(`loadingIcon`),`pi-spin`+i.loadingIcon()))}}function oi(l,f){if(l&1&&(rp(),Rm(0,`svg`,12)),l&2){let i=ES(3);$S(i.cx(`loadingIcon`)),Om(`spin`,!0)}}function li(l,f){}function ni(l,f){l&1&&Tm(0,li,0,0,`ng-template`)}function ai(l,f){if(l&1&&(Zs(0,`span`),Tm(1,ni,1,0,null,13),Fu()),l&2){let i=ES(3);$S(i.cx(`loadingIcon`)),tb(),Om(`ngTemplateOutlet`,i.loadingIconTemplate||i._loadingIconTemplate)}}function ri(l,f){if(l&1&&(aS(0,oi,1,3,`svg`,11),aS(1,ai,2,3,`span`,10)),l&2){let i=ES(2);lS(!i.loadingIconTemplate&&!i._loadingIconTemplate?0:-1),tb(),lS(i.loadingIconTemplate||i._loadingIconTemplate?1:-1)}}function si(l,f){if(l&1&&(Zs(0,`div`,9),Ns(`p-overlay-mask-leave-active`),mo(`p-overlay-mask-enter-active`),aS(1,He,1,2,`i`,10),aS(2,ri,2,2),Fu()),l&2){let i=ES();$S(i.cx(`mask`)),Om(`pBind`,i.ptm(`mask`)),tb(),lS(i.loadingIcon()?1:-1),tb(),lS(i.loadingIcon()?-1:2)}}function di(l,f){l&1&&Fm(0)}function ci(l,f){if(l&1&&(Zs(0,`div`,9),Tm(1,di,1,0,`ng-container`,13),Fu()),l&2){let i=ES();$S(i.cx(`header`)),Om(`pBind`,i.ptm(`header`)),tb(),Om(`ngTemplateOutlet`,i.captionTemplate||i._captionTemplate)}}function pi(l,f){l&1&&Fm(0)}function ui(l,f){if(l&1&&Tm(0,pi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorFirstPageLinkIconTemplate||i._paginatorFirstPageLinkIconTemplate)}}function gi(l,f){l&1&&Tm(0,ui,1,1,`ng-template`,15)}function hi(l,f){l&1&&Fm(0)}function mi(l,f){if(l&1&&Tm(0,hi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorPreviousPageLinkIconTemplate||i._paginatorPreviousPageLinkIconTemplate)}}function bi(l,f){l&1&&Tm(0,mi,1,1,`ng-template`,16)}function fi(l,f){l&1&&Fm(0)}function Ti(l,f){if(l&1&&Tm(0,fi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorLastPageLinkIconTemplate||i._paginatorLastPageLinkIconTemplate)}}function _i(l,f){l&1&&Tm(0,Ti,1,1,`ng-template`,17)}function yi(l,f){l&1&&Fm(0)}function Ci(l,f){if(l&1&&Tm(0,yi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorNextPageLinkIconTemplate||i._paginatorNextPageLinkIconTemplate)}}function wi(l,f){l&1&&Tm(0,Ci,1,1,`ng-template`,18)}function vi(l,f){if(l&1){let i=DS();Zs(0,`p-paginator`,14),jm(`onPageChange`,function(N){Uf(i);let Ke=ES();return Wf(Ke.onPageChange(N))}),aS(1,gi,1,0,null,15),aS(2,bi,1,0,null,16),aS(3,_i,1,0,null,17),aS(4,wi,1,0,null,18),Fu()}if(l&2){let i=ES();Om(`pt`,i.ptm(`pcPaginator`))(`rows`,i.rows())(`first`,i.first())(`totalRecords`,i._totalRecords)(`pageLinkSize`,i.pageLinks())(`styleClass`,i.cx(`pcPaginator`))(`alwaysShow`,i.alwaysShowPaginator())(`rowsPerPageOptions`,i.rowsPerPageOptions())(`templateLeft`,i.paginatorLeftTemplate??i._paginatorLeftTemplate())(`templateRight`,i.paginatorRightTemplate??i._paginatorRightTemplate())(`appendTo`,i.paginatorDropdownAppendTo())(`currentPageReportTemplate`,i.currentPageReportTemplate())(`showFirstLastIcon`,i.showFirstLastIcon())(`dropdownItemTemplate`,i.paginatorDropdownItemTemplate??i._paginatorDropdownItemTemplate())(`showCurrentPageReport`,i.showCurrentPageReport())(`showJumpToPageDropdown`,i.showJumpToPageDropdown())(`showPageLinks`,i.showPageLinks())(`locale`,i.paginatorLocale())(`unstyled`,i.unstyled()),tb(),lS(i.paginatorFirstPageLinkIconTemplate||i._paginatorFirstPageLinkIconTemplate?1:-1),tb(),lS(i.paginatorPreviousPageLinkIconTemplate||i._paginatorPreviousPageLinkIconTemplate?2:-1),tb(),lS(i.paginatorLastPageLinkIconTemplate||i._paginatorLastPageLinkIconTemplate?3:-1),tb(),lS(i.paginatorNextPageLinkIconTemplate||i._paginatorNextPageLinkIconTemplate?4:-1)}}function Si(l,f){l&1&&Fm(0)}function xi(l,f){l&1&&Fm(0)}function Ii(l,f){l&1&&Fm(0)}function Mi(l,f){if(l&1&&(Zs(0,`div`,9)(1,`table`,19,0),Tm(3,Si,1,0,`ng-container`,20),Zs(4,`thead`,21),Tm(5,xi,1,0,`ng-container`,20),Fu(),Rm(6,`tbody`,22),Zs(7,`tfoot`,21),Tm(8,Ii,1,0,`ng-container`,20),Fu()()()),l&2){let i=ES();$S(i.cx(`wrapper`)),Om(`pBind`,i.ptm(`wrapper`)),tb(),Om(`pBind`,i.ptm(`table`))(`ngClass`,i.tableStyleClass())(`ngStyle`,i.tableStyle()),tb(2),Om(`ngTemplateOutlet`,i.colGroupTemplate||i._colGroupTemplate())(`ngTemplateOutletContext`,sT(24,x,i.columns())),tb(),$S(i.cx(`thead`)),Om(`pBind`,i.ptm(`thead`)),tb(),Om(`ngTemplateOutlet`,i.headerTemplate||i._headerTemplate())(`ngTemplateOutletContext`,sT(26,x,i.columns())),tb(),$S(i.cx(`tbody`)),Om(`pBind`,i.ptm(`tbody`))(`unstyled`,i.unstyled())(`pTreeTableBody`,i.columns())(`pTreeTableBodyTemplate`,i.bodyTemplate??i._bodyTemplate()),tb(),$S(i.cx(`tfoot`)),Om(`pBind`,i.ptm(`tfoot`)),tb(),Om(`ngTemplateOutlet`,i.footerTemplate||i._footerTemplate)(`ngTemplateOutletContext`,sT(28,x,i.columns()))}}function ki(l,f){if(l&1&&Rm(0,`div`,23,2),l&2){let i=ES(2);Om(`ngClass`,aT(7,W,i.cx(`scrollableView`),i.cx(`frozenView`)))(`ttScrollableView`,i.frozenColumns())(`unstyled`,i.unstyled())(`frozen`,!0)(`ngStyle`,sT(10,k,i.frozenWidth()))(`scrollHeight`,i.scrollHeight())(`pBind`,i.ptm(`scrollableView`))}}function Di(l,f){if(l&1&&(Zs(0,`div`,9),aS(1,ki,2,12,`div`,23),Rm(2,`div`,24,1),Fu()),l&2){let i=ES();$S(i.cx(`scrollableWrapper`)),Om(`pBind`,i.ptm(`scrollableWrapper`)),tb(),lS(i.frozenColumns()||i.frozenBodyTemplate||i._frozenBodyTemplate()?1:-1),tb(),$S(i.cx(`scrollableView`)),Om(`pBind`,i.ptm(`scrollableView`))(`ttScrollableView`,i.columns())(`unstyled`,i.unstyled())(`frozen`,!1)(`scrollHeight`,i.scrollHeight())(`ngStyle`,aT(12,r,i.frozenWidth(),`calc(100% - `+i.frozenWidth()+`)`))}}function zi(l,f){l&1&&Fm(0)}function Ni(l,f){if(l&1&&Tm(0,zi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorFirstPageLinkIconTemplate||i._paginatorFirstPageLinkIconTemplate)}}function Ei(l,f){l&1&&Tm(0,Ni,1,1,`ng-template`,15)}function Li(l,f){l&1&&Fm(0)}function Pi(l,f){if(l&1&&Tm(0,Li,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorPreviousPageLinkIconTemplate||i._paginatorPreviousPageLinkIconTemplate)}}function Bi(l,f){l&1&&Tm(0,Pi,1,1,`ng-template`,16)}function Fi(l,f){l&1&&Fm(0)}function Ri(l,f){if(l&1&&Tm(0,Fi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorLastPageLinkIconTemplate||i._paginatorLastPageLinkIconTemplate)}}function Vi(l,f){l&1&&Tm(0,Ri,1,1,`ng-template`,17)}function Oi(l,f){l&1&&Fm(0)}function Hi(l,f){if(l&1&&Tm(0,Oi,1,0,`ng-container`,13),l&2){let i=ES(3);Om(`ngTemplateOutlet`,i.paginatorNextPageLinkIconTemplate||i._paginatorNextPageLinkIconTemplate)}}function Ki(l,f){l&1&&Tm(0,Hi,1,1,`ng-template`,18)}function Ai(l,f){if(l&1){let i=DS();Zs(0,`p-paginator`,14),jm(`onPageChange`,function(N){Uf(i);let Ke=ES();return Wf(Ke.onPageChange(N))}),aS(1,Ei,1,0,null,15),aS(2,Bi,1,0,null,16),aS(3,Vi,1,0,null,17),aS(4,Ki,1,0,null,18),Fu()}if(l&2){let i=ES();Om(`pt`,i.ptm(`pcPaginator`))(`rows`,i.rows())(`first`,i.first())(`totalRecords`,i._totalRecords)(`pageLinkSize`,i.pageLinks())(`styleClass`,i.cx(`pcPaginator`))(`alwaysShow`,i.alwaysShowPaginator())(`rowsPerPageOptions`,i.rowsPerPageOptions())(`templateLeft`,i.paginatorLeftTemplate??i._paginatorLeftTemplate())(`templateRight`,i.paginatorRightTemplate??i._paginatorRightTemplate())(`appendTo`,i.paginatorDropdownAppendTo())(`currentPageReportTemplate`,i.currentPageReportTemplate())(`showFirstLastIcon`,i.showFirstLastIcon())(`dropdownItemTemplate`,i.paginatorDropdownItemTemplate??i._paginatorDropdownItemTemplate())(`showCurrentPageReport`,i.showCurrentPageReport())(`showJumpToPageDropdown`,i.showJumpToPageDropdown())(`showPageLinks`,i.showPageLinks())(`locale`,i.paginatorLocale())(`unstyled`,i.unstyled()),tb(),lS(i.paginatorFirstPageLinkIconTemplate||i._paginatorFirstPageLinkIconTemplate?1:-1),tb(),lS(i.paginatorPreviousPageLinkIconTemplate||i._paginatorPreviousPageLinkIconTemplate?2:-1),tb(),lS(i.paginatorLastPageLinkIconTemplate||i._paginatorLastPageLinkIconTemplate?3:-1),tb(),lS(i.paginatorNextPageLinkIconTemplate||i._paginatorNextPageLinkIconTemplate?4:-1)}}function qi(l,f){l&1&&Fm(0)}function Ui(l,f){if(l&1&&(Zs(0,`div`,9),Tm(1,qi,1,0,`ng-container`,13),Fu()),l&2){let i=ES();$S(i.cx(`footer`)),Om(`pBind`,i.ptm(`footer`)),tb(),Om(`ngTemplateOutlet`,i.summaryTemplate||i._summaryTemplate)}}function Gi(l,f){if(l&1&&Rm(0,`div`,9,3),l&2){let i=ES();$S(i.cx(`columnResizerHelper`)),Ym(`display`,`none`),Om(`pBind`,i.ptm(`columnResizerHelper`))}}function $i(l,f){l&1&&(rp(),Rm(0,`svg`,25))}function Wi(l,f){}function Qi(l,f){l&1&&Tm(0,Wi,0,0,`ng-template`)}function ji(l,f){if(l&1&&(Zs(0,`span`,9,4),aS(2,$i,1,0,`svg`,25),Tm(3,Qi,1,0,null,13),Fu()),l&2){let i=ES();$S(i.cx(`reorderIndicatorUp`)),Ym(`display`,`none`),Om(`pBind`,i.ptm(`reorderIndicatorUp`)),tb(2),lS(!i.reorderIndicatorUpIconTemplate&&!i._reorderIndicatorUpIconTemplate()?2:-1),tb(),Om(`ngTemplateOutlet`,i.reorderIndicatorUpIconTemplate||i._reorderIndicatorUpIconTemplate())}}function Ji(l,f){l&1&&(rp(),Rm(0,`svg`,26))}function Xi(l,f){}function Zi(l,f){l&1&&Tm(0,Xi,0,0,`ng-template`)}function Yi(l,f){if(l&1&&(Zs(0,`span`,9,5),aS(2,Ji,1,0,`svg`,26),Tm(3,Zi,1,0,null,13),Fu()),l&2){let i=ES();$S(i.cx(`reorderIndicatorDown`)),Ym(`display`,`none`),Om(`pBind`,i.ptm(`reorderIndicatorDown`)),tb(2),lS(!i.reorderIndicatorDownIconTemplate&&!i._reorderIndicatorDownIconTemplate()?2:-1),tb(),Om(`ngTemplateOutlet`,i.reorderIndicatorDownIconTemplate||i._reorderIndicatorDownIconTemplate())}}return ca({type:d,selectors:[[`p-treeTable`],[`p-treetable`],[`p-tree-table`]],contentQueries:function(f,i,z){if(f&1&&(Hm(z,i._colGroupTemplate,e,4)(z,i._headerTemplate,t,4)(z,i._bodyTemplate,o,4)(z,i._emptyMessageTemplate,n,4)(z,i._paginatorLeftTemplate,a,4)(z,i._paginatorRightTemplate,c,4)(z,i._paginatorDropdownItemTemplate,p,4)(z,i._frozenHeaderTemplate,s,4)(z,i._frozenBodyTemplate,h,4)(z,i._frozenFooterTemplate,u,4)(z,i._frozenColGroupTemplate,y$1,4)(z,i._reorderIndicatorUpIconTemplate,T,4)(z,i._reorderIndicatorDownIconTemplate,B,4)(z,i._togglerIconTemplate,H,4)(z,i.templates,A2,4),Bm(z,K,4)(z,te,4)(z,ie,4)(z,se,4)(z,de,4)(z,ue,4)(z,ge,4)(z,he,4)(z,Ce,4)(z,Ee,4)(z,Le,4)(z,Pe,4)),f&2){SS(15);let N;bS(N=wS())&&(i._captionTemplate=N.first),bS(N=wS())&&(i._footerTemplate=N.first),bS(N=wS())&&(i._summaryTemplate=N.first),bS(N=wS())&&(i._loadingIconTemplate=N.first),bS(N=wS())&&(i._sortIconTemplate=N.first),bS(N=wS())&&(i._checkboxIconTemplate=N.first),bS(N=wS())&&(i._headerCheckboxIconTemplate=N.first),bS(N=wS())&&(i._paginatorFirstPageLinkIconTemplate=N.first),bS(N=wS())&&(i._paginatorLastPageLinkIconTemplate=N.first),bS(N=wS())&&(i._paginatorPreviousPageLinkIconTemplate=N.first),bS(N=wS())&&(i._paginatorNextPageLinkIconTemplate=N.first),bS(N=wS())&&(i._loaderTemplate=N.first)}},viewQuery:function(f,i){f&1&&Um(i.resizeHelperViewChild,Be,5)(i.reorderIndicatorUpViewChild,Fe,5)(i.reorderIndicatorDownViewChild,Re,5)(i.tableViewChild,Ve,5)(i.scrollableViewChild,Oe,5)(i.scrollableFrozenViewChild,C,5),f&2&&SS(6)},hostVars:4,hostBindings:function(f,i){f&2&&(xm(`data-p`,i.dataP)(`data-scrollselectors`,`.p-treetable-scrollable-body`),$S(i.cn(i.cx(`root`),i.styleClass())))},inputs:{columns:[1,`columns`],styleClass:[1,`styleClass`],tableStyle:[1,`tableStyle`],tableStyleClass:[1,`tableStyleClass`],autoLayout:[1,`autoLayout`],lazy:[1,`lazy`],lazyLoadOnInit:[1,`lazyLoadOnInit`],paginator:[1,`paginator`],rows:[1,`rows`],first:[1,`first`],pageLinks:[1,`pageLinks`],rowsPerPageOptions:[1,`rowsPerPageOptions`],alwaysShowPaginator:[1,`alwaysShowPaginator`],paginatorPosition:[1,`paginatorPosition`],paginatorStyleClass:[1,`paginatorStyleClass`],paginatorDropdownAppendTo:[1,`paginatorDropdownAppendTo`],currentPageReportTemplate:[1,`currentPageReportTemplate`],showCurrentPageReport:[1,`showCurrentPageReport`],showJumpToPageDropdown:[1,`showJumpToPageDropdown`],showFirstLastIcon:[1,`showFirstLastIcon`],showPageLinks:[1,`showPageLinks`],defaultSortOrder:[1,`defaultSortOrder`],sortMode:[1,`sortMode`],resetPageOnSort:[1,`resetPageOnSort`],customSort:[1,`customSort`],selectionMode:[1,`selectionMode`],contextMenuSelection:[1,`contextMenuSelection`],contextMenuSelectionMode:[1,`contextMenuSelectionMode`],dataKey:[1,`dataKey`],metaKeySelection:[1,`metaKeySelection`],compareSelectionBy:[1,`compareSelectionBy`],rowHover:[1,`rowHover`],loading:[1,`loading`],loadingIcon:[1,`loadingIcon`],showLoader:[1,`showLoader`],scrollable:[1,`scrollable`],scrollHeight:[1,`scrollHeight`],virtualScroll:[1,`virtualScroll`],virtualScrollItemSize:[1,`virtualScrollItemSize`],virtualScrollOptions:[1,`virtualScrollOptions`],virtualScrollDelay:[1,`virtualScrollDelay`],frozenWidth:[1,`frozenWidth`],frozenColumns:[1,`frozenColumns`],resizableColumns:[1,`resizableColumns`],columnResizeMode:[1,`columnResizeMode`],reorderableColumns:[1,`reorderableColumns`],contextMenu:[1,`contextMenu`],rowTrackBy:[1,`rowTrackBy`],filters:[1,`filters`],globalFilterFields:[1,`globalFilterFields`],filterDelay:[1,`filterDelay`],filterMode:[1,`filterMode`],filterLocale:[1,`filterLocale`],paginatorLocale:[1,`paginatorLocale`],totalRecords:[1,`totalRecords`],sortField:[1,`sortField`],sortOrder:[1,`sortOrder`],multiSortMeta:[1,`multiSortMeta`],selection:[1,`selection`],value:[1,`value`],virtualRowHeight:[1,`virtualRowHeight`],selectionKeys:[1,`selectionKeys`],showGridlines:[1,`showGridlines`]},outputs:{selectionChange:`selectionChange`,contextMenuSelectionChange:`contextMenuSelectionChange`,onFilter:`onFilter`,onNodeExpand:`onNodeExpand`,onNodeCollapse:`onNodeCollapse`,onPage:`onPage`,onSort:`onSort`,onLazyLoad:`onLazyLoad`,sortFunction:`sortFunction`,onColResize:`onColResize`,onColReorder:`onColReorder`,onNodeSelect:`onNodeSelect`,onNodeUnselect:`onNodeUnselect`,onContextMenuSelect:`onContextMenuSelect`,onHeaderCheckboxToggle:`onHeaderCheckboxToggle`,onEditInit:`onEditInit`,onEditComplete:`onEditComplete`,onEditCancel:`onEditCancel`,selectionKeysChange:`selectionKeysChange`},features:[Hu([ve,J,{provide:oo,useExisting:d},{provide:hM,useExisting:d}]),Vw([q]),wm],decls:10,vars:10,consts:[[`table`,``],[`scrollableView`,``],[`scrollableFrozenView`,``],[`resizeHelper`,``],[`reorderIndicatorUp`,``],[`reorderIndicatorDown`,``],[3,`pBind`,`class`],[3,`pt`,`rows`,`first`,`totalRecords`,`pageLinkSize`,`styleClass`,`alwaysShow`,`rowsPerPageOptions`,`templateLeft`,`templateRight`,`appendTo`,`currentPageReportTemplate`,`showFirstLastIcon`,`dropdownItemTemplate`,`showCurrentPageReport`,`showJumpToPageDropdown`,`showPageLinks`,`locale`,`unstyled`],[3,`pBind`,`class`,`display`],[3,`pBind`],[3,`class`],[`data-p-icon`,`spinner`,3,`spin`,`class`],[`data-p-icon`,`spinner`,3,`spin`],[4,`ngTemplateOutlet`],[3,`onPageChange`,`pt`,`rows`,`first`,`totalRecords`,`pageLinkSize`,`styleClass`,`alwaysShow`,`rowsPerPageOptions`,`templateLeft`,`templateRight`,`appendTo`,`currentPageReportTemplate`,`showFirstLastIcon`,`dropdownItemTemplate`,`showCurrentPageReport`,`showJumpToPageDropdown`,`showPageLinks`,`locale`,`unstyled`],[`pTemplate`,`firstpagelinkicon`],[`pTemplate`,`previouspagelinkicon`],[`pTemplate`,`lastpagelinkicon`],[`pTemplate`,`nextpagelinkicon`],[`role`,`treegrid`,3,`pBind`,`ngClass`,`ngStyle`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`role`,`rowgroup`,3,`pBind`],[`role`,`rowgroup`,3,`pBind`,`unstyled`,`pTreeTableBody`,`pTreeTableBodyTemplate`],[3,`ngClass`,`ttScrollableView`,`unstyled`,`frozen`,`ngStyle`,`scrollHeight`,`pBind`],[3,`pBind`,`ttScrollableView`,`unstyled`,`frozen`,`scrollHeight`,`ngStyle`],[`data-p-icon`,`arrow-down`],[`data-p-icon`,`arrow-up`]],template:function(f,i){f&1&&(aS(0,si,3,5,`div`,6),aS(1,ci,2,4,`div`,6),aS(2,vi,5,23,`p-paginator`,7),aS(3,Mi,9,30,`div`,6),aS(4,Di,4,15,`div`,6),aS(5,Ai,5,23,`p-paginator`,7),aS(6,Ui,2,4,`div`,6),aS(7,Gi,2,5,`div`,8),aS(8,ji,4,7,`span`,8),aS(9,Yi,4,7,`span`,8)),f&2&&(lS(i.loading()&&i.showLoader()?0:-1),tb(),lS(i.captionTemplate||i._captionTemplate?1:-1),tb(),lS(i.paginator()&&(i.paginatorPosition()===`top`||i.paginatorPosition()===`both`)?2:-1),tb(),lS(i.scrollable()?-1:3),tb(),lS(i.scrollable()?4:-1),tb(),lS(i.paginator()&&(i.paginatorPosition()===`bottom`||i.paginatorPosition()===`both`)?5:-1),tb(),lS(i.summaryTemplate||i._summaryTemplate?6:-1),tb(),lS(i.resizableColumns()?7:-1),tb(),lS(i.reorderableColumns()?8:-1),tb(),lS(i.reorderableColumns()?9:-1))},dependencies:()=>[q,E,y_,xt,A2,p_,m_,ei,ti,L,y],encapsulation:2})})()}return d})();var ei=(()=>{class d extends AU{tt=g(ee);treeTableService=g(ve);columns=Yt(void 0,{alias:`pTreeTableBody`});template=Yt(void 0,{alias:`pTreeTableBodyTemplate`});frozen=Yt(void 0,{transform:YT});serializedNodes=Yt();scrollerOptions=Yt();subscription;constructor(){super(),this.subscription=this.tt.tableService.uiUpdateSource$.subscribe(()=>{this.tt.virtualScroll()&&this.cd.detectChanges()})}getScrollerOption(e,t){return this.tt.virtualScroll()?(t=t||this.scrollerOptions(),t?t[e]:null):null}getRowIndex(e){let t=this.getScrollerOption(`getItemOptions`);return t?t(e).index:e}onDestroy(){this.subscription&&this.subscription.unsubscribe()}get dataP(){return this.cn({hoverable:this.tt.rowHover()||this.tt.selectionMode(),frozen:this.frozen()})}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=(h,u,y,T)=>({$implicit:h,node:u,rowData:y,columns:T}),t=(h,u)=>({$implicit:h,frozen:u});function o(h,u){return this.tt.rowTrackBy()(h,u)}function n(h,u){h&1&&Fm(0)}function a(h,u){if(h&1&&Tm(0,n,1,0,`ng-container`,0),h&2){let y=ES().$implicit,T=ES();Om(`ngTemplateOutlet`,T.template())(`ngTemplateOutletContext`,lT(2,e,y,y.node,y.node.data,T.columns()))}}function c(h,u){if(h&1&&aS(0,a,1,7,`ng-container`),h&2){let y=u.$implicit;lS(y.visible?0:-1)}}function p(h,u){h&1&&Fm(0)}function s(h,u){if(h&1&&Tm(0,p,1,0,`ng-container`,0),h&2){let y=ES();Om(`ngTemplateOutlet`,y.tt.emptyMessageTemplate||y.tt._emptyMessageTemplate())(`ngTemplateOutletContext`,aT(2,t,y.columns(),y.frozen()))}}return ca({type:d,selectors:[[``,`pTreeTableBody`,``]],hostVars:1,hostBindings:function(u,y){u&2&&xm(`data-p`,y.dataP)},inputs:{columns:[1,`pTreeTableBody`,`columns`],template:[1,`pTreeTableBodyTemplate`,`template`],frozen:[1,`frozen`],serializedNodes:[1,`serializedNodes`],scrollerOptions:[1,`scrollerOptions`]},features:[wm],decls:3,vars:1,consts:[[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(u,y){u&1&&(fS(0,c,1,1,null,null,o,!0),aS(2,s,1,5,`ng-container`)),u&2&&(pS(y.serializedNodes()||y.tt.serializedValue),tb(2),lS(y.tt.isEmpty()?2:-1))},dependencies:[y_],encapsulation:2})})()}return d})();var ti=(()=>{class d extends AU{tt=g(ee);zone=g(Ae);hostName=`TreeTable`;columns=Yt(void 0,{alias:`ttScrollableView`});frozen=Yt(void 0,{transform:YT});scrollHeaderViewChild=CB(`scrollHeader`);scrollHeaderBoxViewChild=CB(`scrollHeaderBox`);scrollBodyViewChild=CB(`scrollBody`);scrollTableViewChild=CB(`scrollTable`);scrollLoadingTableViewChild=CB(`loadingTable`);scrollFooterViewChild=CB(`scrollFooter`);scrollFooterBoxViewChild=CB(`scrollFooterBox`);scrollableAlignerViewChild=CB(`scrollableAligner`);scroller=CB(`scroller`);headerScrollListener;bodyScrollListener;footerScrollListener;frozenSiblingBody;totalRecordsSubscription;_scrollHeight;preventBodyScrollPropagation;_componentStyle=g(J);scrollHeight=Yt();constructor(){super(),Ut(()=>{let e=this.scrollHeight();this._scrollHeight=e,e!=null&&(e.includes(`%`)||e.includes(`calc`))&&console.log(`Percentage scroll height calculation is removed in favor of the more performant CSS based flex mode, use scrollHeight="flex" instead.`)})}onAfterViewInit(){if(fH(this.platformId)){if(this.frozen()){let e=this.scrollableAlignerViewChild();e&&e.nativeElement&&(e.nativeElement.style.height=_H()+`px`)}else{(this.tt.frozenColumns()||this.tt.frozenBodyTemplate||this.tt._frozenBodyTemplate())&&Hy(this.el.nativeElement,`p-treetable-unfrozen-view`);let e=this.el.nativeElement.previousElementSibling;if(e&&(this.tt.virtualScroll()?this.frozenSiblingBody=xH(e,`[data-pc-name="virtualscroller"]`):this.frozenSiblingBody=xH(e,`[data-pc-section="scrollablebody"]`)),this._scrollHeight){let t=Wy(),o=this.scrollHeaderBoxViewChild();o?.nativeElement&&(o.nativeElement.style.paddingRight=t+`px`);let n=this.scrollFooterBoxViewChild();n&&n.nativeElement&&(n.nativeElement.style.paddingRight=t+`px`)}}this.bindEvents()}}bindEvents(){fH(this.platformId)&&this.zone.runOutsideAngular(()=>{let e=this.scrollHeaderViewChild();e&&e.nativeElement&&(this.headerScrollListener=this.renderer.listen(this.scrollHeaderBoxViewChild()?.nativeElement,`scroll`,this.onHeaderScroll.bind(this)));let t=this.scrollFooterViewChild();t&&t.nativeElement&&(this.footerScrollListener=this.renderer.listen(t.nativeElement,`scroll`,this.onFooterScroll.bind(this))),this.frozen()||(this.tt.virtualScroll()?this.bodyScrollListener=this.renderer.listen((this.scroller()?.getElementRef()).nativeElement,`scroll`,this.onBodyScroll.bind(this)):this.bodyScrollListener=this.renderer.listen(this.scrollBodyViewChild()?.nativeElement,`scroll`,this.onBodyScroll.bind(this)))})}unbindEvents(){if(fH(this.platformId)){let e=this.scrollHeaderViewChild();e&&e.nativeElement&&this.headerScrollListener&&(this.headerScrollListener(),this.headerScrollListener=null);let t=this.scrollFooterViewChild();t&&t.nativeElement&&this.footerScrollListener&&(this.footerScrollListener(),this.footerScrollListener=null);let o=this.scrollBodyViewChild();o&&o.nativeElement&&this.bodyScrollListener&&(this.bodyScrollListener(),this.bodyScrollListener=null);let n=this.scroller();n&&n.getElementRef()&&this.bodyScrollListener&&(this.bodyScrollListener(),this.bodyScrollListener=null)}}onHeaderScroll(){let e=this.scrollHeaderViewChild()?.nativeElement.scrollLeft;this.scrollBodyViewChild().nativeElement.scrollLeft=e;let t=this.scrollFooterViewChild();t&&t.nativeElement&&(t.nativeElement.scrollLeft=e),this.preventBodyScrollPropagation=!0}onFooterScroll(){let e=this.scrollFooterViewChild()?.nativeElement.scrollLeft;this.scrollBodyViewChild().nativeElement.scrollLeft=e;let t=this.scrollHeaderViewChild();t&&t.nativeElement&&(t.nativeElement.scrollLeft=e),this.preventBodyScrollPropagation=!0}onBodyScroll(e){if(this.preventBodyScrollPropagation){this.preventBodyScrollPropagation=!1;return}let t=this.scrollHeaderViewChild();t&&t.nativeElement&&(this.scrollHeaderBoxViewChild().nativeElement.style.marginLeft=-1*e.target.scrollLeft+`px`);let o=this.scrollFooterViewChild();o&&o.nativeElement&&(this.scrollFooterBoxViewChild().nativeElement.style.marginLeft=-1*e.target.scrollLeft+`px`),this.frozenSiblingBody&&(this.frozenSiblingBody.scrollTop=e.target.scrollTop)}scrollToVirtualIndex(e){let t=this.scroller();t&&t.scrollToIndex(e)}scrollTo(e){let t=this.scroller();if(t)t.scrollTo(e);else{let o=this.scrollBodyViewChild();o?.nativeElement.scrollTo?o.nativeElement.scrollTo(e):(o.nativeElement.scrollLeft=e.left,o.nativeElement.scrollTop=e.top)}}onDestroy(){this.unbindEvents(),this.frozenSiblingBody=null}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=[`scrollHeader`],t=[`scrollHeaderBox`],o=[`scrollBody`],n=[`scrollTable`],a=[`loadingTable`],c=[`scrollFooter`],p=[`scrollFooterBox`],s=[`scrollableAligner`],h=[`scroller`],u=C=>({$implicit:C}),y=C=>({height:C}),T=(C,x)=>({$implicit:C,options:x}),B=C=>({options:C}),H=(C,x)=>({"max-height":C,"overflow-y":x}),K=()=>({});function te(C,x){C&1&&Fm(0)}function ie$1(C,x){C&1&&Fm(0)}function se(C,x){C&1&&Fm(0)}function de(C,x){if(C&1&&Tm(0,se,1,0,`ng-container`,13),C&2){let r=x.$implicit,W=x.options;ES(2);let k=TS(11);Om(`ngTemplateOutlet`,k)(`ngTemplateOutletContext`,aT(2,T,r,W))}}function ue(C,x){C&1&&Fm(0)}function ge(C,x){if(C&1&&Tm(0,ue,1,0,`ng-container`,13),C&2){let r=x.options,W=ES(3);Om(`ngTemplateOutlet`,W.tt.loaderTemplate||W.tt._loaderTemplate)(`ngTemplateOutletContext`,sT(2,B,r))}}function he(C,x){C&1&&Tm(0,ge,1,4,`ng-template`,null,5,CT)}function Ce(C,x){if(C&1){let r=DS();Zs(0,`p-scroller`,18,3),jm(`onLazyLoad`,function(k){Uf(r);let He=ES();return Wf(He.tt.onLazyItemLoad(k))}),Tm(2,de,1,5,`ng-template`,null,4,CT),aS(4,he,2,0),Fu()}if(C&2){let r=ES();VS(sT(10,y,r.tt.scrollHeight()!==`flex`?r.tt.scrollHeight():void 0)),Om(`items`,r.tt.serializedValue)(`styleClass`,r.cx(`scrollableBody`))(`scrollHeight`,r._scrollHeight!==`flex`?void 0:`100%`)(`itemSize`,r.tt.virtualScrollItemSize()||r.tt._virtualRowHeight)(`lazy`,r.tt.lazy())(`options`,r.tt.virtualScrollOptions())(`pt`,r.ptm(`virtualScroller`)),tb(4),lS(r.tt.loaderTemplate||r.tt._loaderTemplate?4:-1)}}function Ee(C,x){C&1&&Fm(0)}function Le(C,x){if(C&1&&(Zs(0,`div`,12,6),Tm(2,Ee,1,0,`ng-container`,13),Fu()),C&2){let r=ES(),W=TS(11);$S(r.cx(`scrollableBody`)),Om(`pBind`,r.ptm(`scrollableBody`))(`ngStyle`,aT(6,H,r.tt.scrollHeight()!==`flex`?r._scrollHeight:void 0,!r.frozen()&&r.tt.scrollHeight()?`scroll`:void 0)),tb(2),Om(`ngTemplateOutlet`,W)(`ngTemplateOutletContext`,aT(10,T,r.serializedValue,iT(9,K)))}}function Pe(C,x){C&1&&Fm(0)}function Be(C,x){C&1&&Rm(0,`div`,null,8),C&2&&Ym(`background-color`,`transparent`)}function Fe(C,x){if(C&1&&(Zs(0,`table`,19,7),Tm(2,Pe,1,0,`ng-container`,13),Rm(3,`tbody`,20),Fu(),aS(4,Be,2,2,`div`,21)),C&2){let r=x.$implicit,W=x.options,k=ES();VS(W.contentStyle),$S(k.tt.tableStyleClass()),Om(`pBind`,k.ptm(`table`))(`ngClass`,W.contentStyleClass)(`ngStyle`,k.tt.tableStyle()),tb(2),Om(`ngTemplateOutlet`,k.frozen()?k.tt.frozenColGroupTemplate||k.tt._frozenColGroupTemplate()||k.tt.colGroupTemplate||k.tt._colGroupTemplate():k.tt.colGroupTemplate||k.tt._colGroupTemplate())(`ngTemplateOutletContext`,sT(19,u,k.columns())),tb(),$S(k.cx(`tbody`)),Om(`pBind`,k.ptm(`tbody`))(`pBind`,k.ptm(`tbody`))(`pTreeTableBody`,k.columns())(`unstyled`,k.unstyled())(`pTreeTableBodyTemplate`,k.frozen()?k.tt.frozenBodyTemplate||k.tt._frozenBodyTemplate()||k.tt.bodyTemplate||k.tt._bodyTemplate():k.tt.bodyTemplate||k.tt._bodyTemplate())(`serializedNodes`,r)(`frozen`,k.frozen()),tb(),lS(k.frozen()?4:-1)}}function Re(C,x){C&1&&Fm(0)}function Ve(C,x){C&1&&Fm(0)}function Oe(C,x){if(C&1&&(Zs(0,`div`,11,9)(2,`div`,11,10)(4,`table`,22),Tm(5,Re,1,0,`ng-container`,13),Zs(6,`tfoot`,14),Tm(7,Ve,1,0,`ng-container`,13),Fu()()()()),C&2){let r=ES();$S(r.cx(`scrollableFooter`)),Om(`pBind`,r.ptm(`scrollableFooter`)),tb(2),$S(r.cx(`scrollableFooterBox`)),Om(`pBind`,r.ptm(`scrollableFooterBox`)),tb(2),$S(r.cx(`scrollableFooterTable`)),Om(`ngClass`,r.tt.tableStyleClass())(`ngStyle`,r.tt.tableStyle())(`pBind`,r.ptm(`scrollableFooterTable`)),tb(),Om(`ngTemplateOutlet`,r.frozen()?r.tt.frozenColGroupTemplate||r.tt._frozenColGroupTemplate()||r.tt.colGroupTemplate||r.tt._colGroupTemplate():r.tt.colGroupTemplate||r.tt._colGroupTemplate())(`ngTemplateOutletContext`,sT(18,u,r.columns())),tb(),$S(r.cx(`tfoot`)),Om(`pBind`,r.ptm(`tfoot`)),tb(),Om(`ngTemplateOutlet`,r.frozen()?r.tt.frozenFooterTemplate||r.tt._frozenFooterTemplate()||r.tt.footerTemplate||r.tt._footerTemplate:r.tt.footerTemplate||r.tt._footerTemplate)(`ngTemplateOutletContext`,sT(20,u,r.columns()))}}return ca({type:d,selectors:[[``,`ttScrollableView`,``]],viewQuery:function(x,r){x&1&&Um(r.scrollHeaderViewChild,e,5)(r.scrollHeaderBoxViewChild,t,5)(r.scrollBodyViewChild,o,5)(r.scrollTableViewChild,n,5)(r.scrollLoadingTableViewChild,a,5)(r.scrollFooterViewChild,c,5)(r.scrollFooterBoxViewChild,p,5)(r.scrollableAlignerViewChild,s,5)(r.scroller,h,5),x&2&&SS(9)},inputs:{columns:[1,`ttScrollableView`,`columns`],frozen:[1,`frozen`],scrollHeight:[1,`scrollHeight`]},features:[Hu([J]),wm],decls:13,vars:24,consts:[[`scrollHeader`,``],[`scrollHeaderBox`,``],[`buildInItems`,``],[`scroller`,``],[`content`,``],[`loader`,``],[`scrollBody`,``],[`scrollTable`,``],[`scrollableAligner`,``],[`scrollFooter`,``],[`scrollFooterBox`,``],[3,`pBind`],[3,`pBind`,`ngStyle`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`role`,`rowgroup`,3,`pBind`],[3,`items`,`styleClass`,`style`,`scrollHeight`,`itemSize`,`lazy`,`options`,`pt`],[3,`class`,`pBind`,`ngStyle`],[3,`class`,`pBind`],[3,`onLazyLoad`,`items`,`styleClass`,`scrollHeight`,`itemSize`,`lazy`,`options`,`pt`],[`role`,`treegrid`,3,`pBind`,`ngClass`,`ngStyle`],[`role`,`rowgroup`,3,`pBind`,`pTreeTableBody`,`unstyled`,`pTreeTableBodyTemplate`,`serializedNodes`,`frozen`],[3,`background-color`],[3,`ngClass`,`ngStyle`,`pBind`]],template:function(x,r){x&1&&(Zs(0,`div`,11,0)(2,`div`,11,1)(4,`table`,12),Tm(5,te,1,0,`ng-container`,13),Zs(6,`thead`,14),Tm(7,ie$1,1,0,`ng-container`,13),Fu()()()(),aS(8,Ce,5,12,`p-scroller`,15),aS(9,Le,3,13,`div`,16),Tm(10,Fe,5,21,`ng-template`,null,2,CT),aS(12,Oe,8,22,`div`,17)),x&2&&($S(r.cx(`scrollableHeader`)),Om(`pBind`,r.ptm(`scrollableHeader`)),tb(2),$S(r.cx(`scrollableHeaderBox`)),Om(`pBind`,r.ptm(`scrollableHeaderBox`)),tb(2),$S(r.cn(r.cx(`scrollableHeaderTable`),r.tt.tableStyleClass())),Om(`pBind`,r.ptm(`scrollableHeaderTable`))(`ngStyle`,r.tt.tableStyle()),tb(),Om(`ngTemplateOutlet`,r.frozen()?r.tt.frozenColGroupTemplate||r.tt._frozenColGroupTemplate()||r.tt.colGroupTemplate||r.tt._colGroupTemplate():r.tt.colGroupTemplate||r.tt._colGroupTemplate())(`ngTemplateOutletContext`,sT(20,u,r.columns())),tb(),$S(r.cx(`thead`)),Om(`pBind`,r.ptm(`thead`)),tb(),Om(`ngTemplateOutlet`,r.frozen()?r.tt.frozenHeaderTemplate||r.tt._frozenHeaderTemplate()||r.tt.headerTemplate||r.tt._headerTemplate():r.tt.headerTemplate||r.tt._headerTemplate())(`ngTemplateOutletContext`,sT(22,u,r.columns())),tb(),lS(r.tt.virtualScroll()?8:-1),tb(),lS(r.tt.virtualScroll()?-1:9),tb(3),lS(r.tt.footerTemplate||r.tt._footerTemplate?12:-1))},dependencies:[q,m_,y_,ie,p_,ei],encapsulation:2})})()}return d})();var lo=(()=>{class d extends AU{tt=g(ee);cd=g(ma);hostName=`TreeTable`;field=Yt();ariaLabelDesc=Yt();ariaLabelAsc=Yt();subscription;sortOrder;_componentStyle=g(J);constructor(){super(),this.subscription=this.tt.tableService.sortSource$.subscribe(()=>{this.updateSortState(),this.cd.markForCheck()})}onInit(){this.updateSortState()}onClick(e){e.preventDefault()}getMultiSortMetaIndex(){let e=this.tt._multiSortMeta,t=-1;if(e&&this.tt.sortMode()===`multiple`&&e.length>1)for(let o=0;o<e.length;o++){let n=e[o],a=this.field();if(n.field===a||n.field===a){t=o;break}}return t}updateSortState(){let e=this.tt.sortMode();if(e===`single`)this.sortOrder=this.tt.isSorted(this.field())?this.tt.sortOrder():0;else if(e===`multiple`){let t=this.tt.getSortMeta(this.field());this.sortOrder=t?t.order:0}}getBadgeValue(){return this.getMultiSortMetaIndex()+1}isMultiSorted(){return this.tt.sortMode()===`multiple`&&this.getMultiSortMetaIndex()>-1}onDestroy(){this.subscription&&this.subscription.unsubscribe()}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=u=>({$implicit:u});function t(u,y){if(u&1&&(rp(),Rm(0,`svg`,5)),u&2){let T=ES(2);$S(T.cx(`sortableColumnIcon`)),Om(`pBind`,T.ptm(`sortableColumnIcon`))}}function o(u,y){if(u&1&&(rp(),Rm(0,`svg`,6)),u&2){let T=ES(2);$S(T.cx(`sortableColumnIcon`)),Om(`pBind`,T.ptm(`sortableColumnIcon`))}}function n(u,y){if(u&1&&(rp(),Rm(0,`svg`,7)),u&2){let T=ES(2);$S(T.cx(`sortableColumnIcon`)),Om(`pBind`,T.ptm(`sortableColumnIcon`))}}function a(u,y){if(u&1&&(aS(0,t,1,3,`svg`,2),aS(1,o,1,3,`svg`,3),aS(2,n,1,3,`svg`,4)),u&2){let T=ES();lS(T.sortOrder===0?0:-1),tb(),lS(T.sortOrder===1?1:-1),tb(),lS(T.sortOrder===-1?2:-1)}}function c(u,y){}function p(u,y){u&1&&Tm(0,c,0,0,`ng-template`)}function s(u,y){if(u&1&&(Zs(0,`span`,8),Tm(1,p,1,0,null,9),Fu()),u&2){let T=ES();$S(T.cx(`sortableColumnIcon`)),Om(`pBind`,T.ptm(`sortableColumnIcon`)),tb(),Om(`ngTemplateOutlet`,T.tt.sortIconTemplate||T.tt._sortIconTemplate)(`ngTemplateOutletContext`,sT(5,e,T.sortOrder))}}function h(u,y){if(u&1&&Rm(0,`p-badge`,10),u&2){let T=ES();$S(T.cx(`sortableColumnBadge`)),Om(`value`,T.getBadgeValue())(`pt`,T.ptm(`pcSortableColumnBadge`))(`unstyled`,T.unstyled())}}return ca({type:d,selectors:[[`p-treeTableSortIcon`],[`p-treetable-sort-icon`],[`p-tree-table-sort-icon`]],inputs:{field:[1,`field`],ariaLabelDesc:[1,`ariaLabelDesc`],ariaLabelAsc:[1,`ariaLabelAsc`]},features:[Hu([J]),wm],decls:3,vars:3,consts:[[3,`class`,`pBind`],[`size`,`small`,3,`class`,`value`,`pt`,`unstyled`],[`data-p-icon`,`sort-alt`,3,`class`,`pBind`],[`data-p-icon`,`sort-amount-up-alt`,3,`class`,`pBind`],[`data-p-icon`,`sort-amount-down`,3,`class`,`pBind`],[`data-p-icon`,`sort-alt`,3,`pBind`],[`data-p-icon`,`sort-amount-up-alt`,3,`pBind`],[`data-p-icon`,`sort-amount-down`,3,`pBind`],[3,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`size`,`small`,3,`value`,`pt`,`unstyled`]],template:function(y,T){y&1&&(aS(0,a,3,3),aS(1,s,2,7,`span`,0),aS(2,h,1,5,`p-badge`,1)),y&2&&(lS(!T.tt.sortIconTemplate&&!T.tt._sortIconTemplate?0:-1),tb(),lS(T.tt.sortIconTemplate||T.tt._sortIconTemplate?1:-1),tb(),lS(T.isMultiSorted()?2:-1))},dependencies:[S,q,x,A,y_,k],encapsulation:2})})()}return d})();var no=(()=>{class d extends AU{tt=g(ee);tableService=g(ve);cd=g(ma);hostName=`TreeTable`;disabled=Yt(void 0,{transform:YT});rowNode=Yt(void 0,{alias:`value`});checked;partialChecked;focused;subscription;_componentStyle=g(J);constructor(){super(),this.subscription=this.tt.tableService.selectionSource$.subscribe(()=>{this.tt.selectionKeys()?(this.checked=this.tt.isNodeSelected(this.rowNode().node),this.partialChecked=this.tt.isNodePartialSelected(this.rowNode().node)):(this.checked=this.tt.isSelected(this.rowNode().node),this.partialChecked=this.rowNode().node.partialSelected),this.cd.markForCheck()})}onInit(){this.tt.selectionKeys()?(this.checked=this.tt.isNodeSelected(this.rowNode().node),this.partialChecked=this.tt.isNodePartialSelected(this.rowNode().node)):(this.checked=this.tt.isSelected(this.rowNode().node),this.partialChecked=this.rowNode().node.partialSelected)}onClick(e){if(!this.disabled())if(this.tt.selectionKeys()){let t=!this.checked;this.tt.toggleCheckbox({originalEvent:e,check:t,rowNode:this.rowNode()})}else this.tt.toggleNodeWithCheckbox({originalEvent:e,rowNode:this.rowNode()});MH()}onFocus(){this.focused=!0}onBlur(){this.focused=!1}onDestroy(){this.subscription&&this.subscription.unsubscribe()}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=(c,p)=>({$implicit:c,partialSelected:p});function t(c,p){}function o(c,p){c&1&&Tm(0,t,0,0,`ng-template`)}function n(c,p){if(c&1&&Tm(0,o,1,0,null,2),c&2){let s=ES(2);Om(`ngTemplateOutlet`,s.tt.checkboxIconTemplate||s.tt._checkboxIconTemplate)(`ngTemplateOutletContext`,aT(2,e,s.checked,s.partialChecked))}}function a(c,p){c&1&&Tm(0,n,1,5,`ng-template`,1)}return ca({type:d,selectors:[[`p-treeTableCheckbox`],[`p-treetable-checkbox`],[`p-tree-table-checkbox`]],inputs:{disabled:[1,`disabled`],rowNode:[1,`value`,`rowNode`]},features:[Hu([J]),wm],decls:2,vars:9,consts:[[3,`onChange`,`ngModel`,`pt`,`binary`,`disabled`,`indeterminate`,`styleClass`,`tabIndex`,`unstyled`],[`pTemplate`,`icon`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(p,s){p&1&&(Zs(0,`p-checkbox`,0),Vb(),jm(`onChange`,function(u){return s.onClick(u)}),aS(1,a,1,0,null,1),Fu()),p&2&&(Om(`ngModel`,s.checked)(`pt`,s.ptm(`pcRowCheckbox`))(`binary`,!0)(`disabled`,s.disabled())(`indeterminate`,s.partialChecked)(`styleClass`,s.cx(`pcNodeCheckbox`))(`tabIndex`,-1)(`unstyled`,s.unstyled()),$b(),tb(),lS(s.tt.checkboxIconTemplate||s.tt._checkboxIconTemplate?1:-1))},dependencies:[xe,hn,ln,Tt,A2,y_],encapsulation:2})})()}return d})();var ao=(()=>{class d extends AU{tt=g(ee);tableService=g(ve);checked;disabled;selectionChangeSubscription;valueChangeSubscription;constructor(){super(),this.valueChangeSubscription=this.tt.tableService.uiUpdateSource$.subscribe(()=>{this.checked=this.updateCheckedState()}),this.selectionChangeSubscription=this.tt.tableService.selectionSource$.subscribe(()=>{this.checked=this.updateCheckedState()})}onInit(){this.checked=this.updateCheckedState()}onClick(e){let t=this.tt?.value();(t||this.tt?.filteredNodes)&&(t&&t.length>0||this.tt?.filteredNodes&&this.tt.filteredNodes.length>0)&&this.tt?.toggleNodesWithCheckbox(e,!this.checked),MH()}onDestroy(){this.selectionChangeSubscription&&this.selectionChangeSubscription.unsubscribe(),this.valueChangeSubscription&&this.valueChangeSubscription.unsubscribe()}updateCheckedState(){this.cd.markForCheck();let e,t=this.tt.filteredNodes||this.tt.value();if(t){if(this.tt.selectionKeys())for(let o of t)if(this.tt.isNodeSelected(o))e=!0;else{e=!1;break}if(!this.tt.selectionKeys())for(let o of t)if(this.tt.isSelected(o))e=!0;else{e=!1;break}}else e=!1;return e}static ɵfac=function(t){return new(t||d)};static ɵcmp=(function(){let e=c=>({$implicit:c});function t(c,p){}function o(c,p){c&1&&Tm(0,t,0,0,`ng-template`)}function n(c,p){if(c&1&&Tm(0,o,1,0,null,2),c&2){let s=ES(2);Om(`ngTemplateOutlet`,s.tt.headerCheckboxIconTemplate||s.tt._headerCheckboxIconTemplate)(`ngTemplateOutletContext`,sT(2,e,s.checked))}}function a(c,p){c&1&&Tm(0,n,1,4,`ng-template`,1)}return ca({type:d,selectors:[[`p-treeTableHeaderCheckbox`],[`p-tree-table-header-checkbox`],[`p-treetableheadercheckbox`]],features:[wm],decls:2,vars:6,consts:[[3,`onChange`,`ngModel`,`pt`,`binary`,`disabled`,`unstyled`],[`pTemplate`,`icon`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(p,s){p&1&&(Zs(0,`p-checkbox`,0),Vb(),jm(`onChange`,function(u){return s.onClick(u)}),aS(1,a,1,0,null,1),Fu()),p&2&&(Om(`ngModel`,s.checked)(`pt`,s.ptm(`pcHeaderCheckbox`))(`binary`,!0)(`disabled`,!s.tt.value()||s.tt.value().length===0)(`unstyled`,s.unstyled()),$b(),tb(),lS(s.tt.headerCheckboxIconTemplate||s.tt._headerCheckboxIconTemplate?1:-1))},dependencies:[xe,hn,ln,Tt,A2,y_],encapsulation:2})})()}return d})();var _t=(()=>{class d extends AU{tt=g(ee);hostName=`TreeTable`;bindDirectiveInstance=g(q,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`toggler`))}rowNode=Yt();_componentStyle=g(J);get toggleButtonAriaLabel(){return this.config.translation?this.rowNode().expanded?this.config.translation?.aria?.collapseRow:this.config.translation?.aria?.expandRow:void 0}onClick(e){this.rowNode().node.expanded=!this.rowNode().node.expanded,this.rowNode().node.expanded?this.tt.onNodeExpand.emit({originalEvent:e,node:this.rowNode().node}):this.tt.onNodeCollapse.emit({originalEvent:e,node:this.rowNode().node}),this.tt.updateSerializedValue(),this.tt.tableService.onUIUpdate(this.tt.value()),e.preventDefault()}static ɵfac=(()=>{let e;return function(o){return(e||(e=Sh(d)))(o||d)}})();static ɵcmp=(function(){let e=p=>({$implicit:p});function t(p,s){if(p&1&&(rp(),Rm(0,`svg`,2)),p&2){let h=ES(2);Om(`pBind`,h.ptm(`nodetoggleicon`)),xm(`aria-hidden`,!0)}}function o(p,s){if(p&1&&(rp(),Rm(0,`svg`,3)),p&2){let h=ES(2);Om(`pBind`,h.ptm(`nodetoggleicon`)),xm(`aria-hidden`,!0)}}function n(p,s){if(p&1&&(aS(0,t,1,2,`svg`,2),aS(1,o,1,2,`svg`,3)),p&2){let h=ES();lS(h.rowNode().node.expanded?0:-1),tb(),lS(h.rowNode().node.expanded?-1:1)}}function a(p,s){}function c(p,s){p&1&&Tm(0,a,0,0,`ng-template`)}return ca({type:d,selectors:[[`p-treeTableToggler`],[`p-treetabletoggler`],[`p-treetable-toggler`]],inputs:{rowNode:[1,`rowNode`]},features:[Hu([J]),Vw([q]),wm],decls:3,vars:14,consts:[[`type`,`button`,`tabindex`,`-1`,`pRipple`,``,3,`click`,`pBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`data-p-icon`,`chevron-down`,3,`pBind`],[`data-p-icon`,`chevron-right`,3,`pBind`]],template:function(s,h){s&1&&(Zs(0,`button`,0),jm(`click`,function(y){return h.onClick(y)}),aS(1,n,2,2),Tm(2,c,1,0,null,1),Fu()),s&2&&($S(h.cx(`toggler`)),Ym(`visibility`,h.rowNode().node.leaf===!1||h.rowNode().node.children&&h.rowNode().node.children.length?`visible`:`hidden`)(`margin-inline-start`,h.rowNode().level*16+`px`),Om(`pBind`,h.ptm(`rowToggleButton`)),xm(`data-pc-group-section`,`rowactionbutton`)(`aria-label`,h.toggleButtonAriaLabel),tb(),lS(!h.tt.togglerIconTemplate&&!h.tt._togglerIconTemplate()?1:-1),tb(),Om(`ngTemplateOutlet`,h.tt.togglerIconTemplate||h.tt._togglerIconTemplate())(`ngTemplateOutletContext`,sT(12,e,h.rowNode().node.expanded)))},dependencies:[X,q,m$1,m$2,y_],encapsulation:2})})()}return d})();var ii=(()=>{class d{static ɵfac=function(t){return new(t||d)};static ɵmod=$o({type:d});static ɵinj=Xn({imports:[nd,Zt,ie,E,L,y,S,x,A,ne,m$3,m$1,m$2,xe,x2,hn,F,ee,_t,ti,lo,no,ao,x2]})}return d})();function so(d,Ne){d&1&&(Zs(0,`tr`)(1,`th`),QS(2,`Name`),Fu(),Zs(3,`th`),QS(4,`Size`),Fu(),Zs(5,`th`),QS(6,`Type`),Fu()())}function co(d,Ne){if(d&1&&(Zs(0,`tr`)(1,`td`),Rm(2,`p-treeTableToggler`,6),QS(3),Fu(),Zs(4,`td`),QS(5),Fu(),Zs(6,`td`),QS(7),Fu()()),d&2){let e=Ne.$implicit,t=Ne.rowData;tb(2),Om(`rowNode`,e),tb(),$u(` `,t.name,` `),tb(2),ry(t.size),tb(2),ry(t.type)}}var Yo=(()=>{class d{constructor(){this.files=[{data:{name:`Documents`,size:`75kb`,type:`Folder`},children:[{data:{name:`Work.pdf`,size:`15kb`,type:`PDF`}},{data:{name:`Home.pdf`,size:`60kb`,type:`PDF`}}]},{data:{name:`Events`,size:`20kb`,type:`Folder`},children:[{data:{name:`Meeting.doc`,size:`20kb`,type:`Document`}}]}]}static{this.ɵfac=function(t){return new(t||d)}}static{this.ɵcmp=ca({type:d,selectors:[[`uk-treetable-demo`]],decls:10,vars:1,consts:[[`header`,``],[`body`,``],[1,`demo-page__title`],[1,`demo-section`],[1,`demo-section__title`],[3,`value`],[3,`rowNode`]],template:function(t,o){t&1&&(Zs(0,`h1`,2),QS(1,`TreeTable`),Fu(),Zs(2,`section`,3)(3,`h2`,4),QS(4,`Basic`),Fu(),Zs(5,`p-treeTable`,5),Tm(6,so,7,0,`ng-template`,null,0,CT)(8,co,8,4,`ng-template`,null,1,CT),Fu()()),t&2&&(tb(5),Om(`value`,o.files))},dependencies:[ii,ee,_t],encapsulation:2})}}return d})();export{Yo as TreeTableDemo};