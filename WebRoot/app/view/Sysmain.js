Ext.define('XYDYOA.view.Sysmain' ,{
    extend: 'Ext.tab.Panel',
    alias : 'widget.sysmain',
    requires: ['XYDYOA.view.component.SysMainStatusBar'],
	region : 'center',
	id : 'sysmain', // 界面右部:只用于占位；
	frame: true,
	bbar: { xtype: 'sysmainstatusbar',id :'sys-main-status-bar'},
    initComponent: function() {
  	   this.items = [{
			title: "<span style='color:#46A3FF;font-size:14px'>"+'流程向导'+"</span>",
			closeable: false,
			xtype: 'panel',
			id: 'navPanel',
			itemId: 'navPanel',
			layout: 'fit',
			items: [{
					xtype: 'panel',
					title: 'OA系统',
					bodyStyle: "padding:20px;background-image:url('icons/wallpaper/cloud.jpg');background-repeat:repeat repeat;background-position:50% 50%",
					items:[{
							xtype: 'dataview',
							id: 'navView',
							cls: 'navView',
							multiSelect: true,
							overItemCls: 'x-view-over',
							itemSelector: 'div.navView-thumb-wrap',
							enableDrag: false,
							tpl: [
								'<tpl for=".">',
									'<div class="navView-thumb-wrap">',
										'<div class="navView-thumb">',
										(!Ext.isIE6? '<img src="{moduleIcon}" style="width:72px;height:72px;" title="{moduleName}"/>' : 
										'<div style="width:72px;height:72px;filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(src=\'{moduleIcon}\')" title="{moduleName}"></div>'),
										'</div>',
										'<div class="navView-module-title">',
											'<div class="navView-module-title-inner">{moduleName}</div>',
											'<div class="navView-module-title-inner-right"></div>',
										'</div>',
									'</div>',
								'</tpl>'
								],
							store :  {model:'XYDYOA.model.Module'}
					}]
			}]
		}],
        this.callParent(arguments);
    }
});
