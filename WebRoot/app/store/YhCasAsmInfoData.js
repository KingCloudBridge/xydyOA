Ext.define('XYDYOA.store.YhCasAsmInfoData', {
  extend: 'Ext.data.Store',
  autoLoad: true,
  filterOnLoad:true,
  model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_yh_cas_asm_info_data.txt',
		reader : {type : 'json',root : 'result'}
	} 
});