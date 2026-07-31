Ext.define('XYDYOA.store.TeamMemberData', {
    extend: 'Ext.data.Store',
    autoLoad: true,
    model: 'XYDYOA.model.Common',
	proxy : {
		type : 'ajax',
		url : 'dictData/dict_team_member_data.txt',
		reader : {
			type : 'json',
			root : 'result'
		}
	}
});