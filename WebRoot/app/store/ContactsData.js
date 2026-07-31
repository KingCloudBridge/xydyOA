/**
 * 联系人字典文件store
 * @author Pumbaa
 * 2015-5-18 15:12:25
 */
Ext.define('XYDYOA.store.ContactsData', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Common',
    autoLoad: true,
    filterOnLoad:true,
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_contacts_data.txt',
		method : 'POST',
		reader : {type : 'json',root : 'result'}
	}
});