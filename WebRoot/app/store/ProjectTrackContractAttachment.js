/**
 * @author Bridge
 * 2015-10-22 14:22:30
 */
Ext.define('XYDYOA.store.ProjectTrackContractAttachment', {
	 extend: 'Ext.data.Store',
	    model: 'XYDYOA.model.ProjectTrackContractAttachment',
	    autoLoad: true,
		proxy : {
			type : 'ajax',
			url : 'dictData/dict_contractattchment_data.txt',
			method : 'POST',
			reader : {type : 'json',root : 'result'}
	}
});
