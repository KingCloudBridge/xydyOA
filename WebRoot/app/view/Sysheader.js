Ext.define('XYDYOA.view.Sysheader' ,{
    extend: 'Ext.panel.Panel',
    alias : 'widget.sysheader',
    requires: ['XYDYOA.view.component.ModulePanel'],
	region : 'north', 
	layout : 'border',
	id : 'sysheader',
	collapsed : true,
	collapsible:true,
	frame : true,
	title:"<span style='color:#46A3FF;font-weight:bold;font-style:italic;font-size:13px'>协宇东盈信息管理系统1.0版本</span>",
	height : 80,
    initComponent: function() {
       this.items = [{
					xtype: 'modulepanel',
					region : 'west',
					//bodyStyle : 'background:#DFE9F6;border:0;cursor:pointer;',
					//html : '<img src="css/images/logo_new.png" />'
					//设置背景图片  
                    bodyStyle: {  
                        background: 'url(css/images/logo_new.png)  no-repeat #DFE9F6 ',
                        cursor: 'pointer',
                        padding: '170px'  
                    }
				}, {
					region : 'center',
					padding : '15 0 0 0',
					bodyStyle : 'background:#DFE9F6;border:0;font-size:30px;font-family:华文行楷;color:red',
					html : ''
				}, {
					region : 'east',
					frame : true,
					width : 420,
					layout: { 
						type : 'hbox', 
						align : 'middle',
						pack : 'center' 
					},
					defaults: { 
						iconAlign : 'left',
					    scale : 'medium',
					    pressed : true,
					    arrowAlign : 'right',
						style : 'margin-right: 10px', 
						width:90
					},
					items : [{
						xtype : 'button',
						id : 'switchFunctionMenu',
						tooltip :'<span style="font-size:12px">系统导航功能</span>',
						text : '显示导航',
						iconCls:'system_theme',
						action : 'showNav'
					},{
						xtype : 'button',
						text : '重新登录',
						iconCls:'return_theme',
						tooltip :'<span style="font-size:12px">重新登录</span>',
						action : 'reLogin'
					},{
						xtype : 'button',
						text : '退出系统',
						iconCls:'delete_theme',
						tooltip :'<span style="font-size:12px">退出系统</span>',
						action : 'exit'
					},{
					  xtype:'button',
					  text:'主题色彩',
					  width:110,
					  iconCls:'color_theme',
					  tooltip :'<span style="font-size:12px">系统主题切换</span>',
					  id:'themeColor',
					  menu:[{
					      text:'默认主题',
					      action: 'themeDefault'
					  },{
					     text:'灰色主题',
					     action: 'themeGray'
					  },{
					    text:'黑色主题',
					    action: 'themeBlack'
					  }]
					}]
				}]
        this.callParent(arguments);
    }
});
