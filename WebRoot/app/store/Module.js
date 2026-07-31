Ext.define('XYDYOA.store.Module', {
    extend: 'Ext.data.Store',
    model: 'XYDYOA.model.Module',
    autoLoad: true,
    storeId : 'xtModuleStore',
    proxy: {
        type: 'ajax',
        method : 'POST',
        url : 'login/getModuleTree'
    },
//    root: {
//			moduleId : 'root',
//			moduleName : '系统功能',
//			expanded: true,
//			children : {}
//		  },
    listeners : {  
        beforeload : function(store, operation) {  
            var new_params = {
                subSysId : Ext.util.Cookies.get('subSysId'),
				roleId :   Ext.util.Cookies.get('roleId')
            };  
            Ext.apply(store.proxy.extraParams, new_params);
        }  
    } 
});
