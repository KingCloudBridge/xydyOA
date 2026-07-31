Ext.define('XYDYOA.view.component.SysMainStatusBar' ,{
    extend: 'Ext.ux.statusbar.StatusBar',
    alias : 'widget.sysmainstatusbar',
    height : 24,
    initComponent: function() {
		this.items = [{
			xtype : 'displayfield',
			fieldLabel : '用户',
			labelWidth: 40,
			value : Ext.util.Cookies.get('userId'),//XYDY.LoginInfo.getUserId(),
			style: 'margin-right: 30px',
			fieldStyle: 'color:blue;font-size:16px;font-weight:bold;'
		},{
			xtype : 'displayfield',
			fieldLabel : '员工',
			labelWidth: 40,
			value : Ext.util.Cookies.get('empName'),//XYDY.LoginInfo.getEmpName(),
			style: 'margin-right:30px',
			fieldStyle: 'color:blue;font-size:16px;font-weight:bold;'
		},{
			xtype : 'displayfield',
			fieldLabel : '部门',
			labelWidth: 40,
			value : Ext.util.Cookies.get('deptName'),//XYDY.LoginInfo.getDeptName(),
			style: 'margin-right: 30px',
			fieldStyle: 'color:blue;font-size:16px;font-weight:bold;'
		},{
			xtype : 'displayfield',
			fieldLabel : '审核人',
			labelWidth: 50,
			id: 'sysAuditEmpName',
			value : Ext.util.Cookies.get('auditEmpName'),//XYDY.LoginInfo.getAuditEmpName(),
			fieldStyle: 'color:red;font-size:16px;font-weight:bold;'
		}, '->', {
			xtype: 'button',
			id: 'sysTime'
		}]
        this.callParent(arguments);
    }
});
