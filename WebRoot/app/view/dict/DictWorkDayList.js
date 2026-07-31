/**
 * 工作日信息列表视图
 */
Ext.define('XYDYOA.view.dict.DictWorkDayList' ,{ 
    extend: 'Ext.grid.Panel',
    alias : 'widget.dictworkdaylist',
	region : 'center',
	columnLines : true,
//	height : 380,
	frame : true,
	store : 'DictWorkDay',
	saveOrUpdate:'',
	plugins:[  
//	    Ext.create('Ext.grid.plugin.CellEditing',{  	//单元格编辑
		Ext.create('Ext.grid.plugin.RowEditing',{		//行编辑
	         clicksToEdit:2, //设置单击单元格编辑  
	         autoCancel : false,
	         saveBtnText: '保存',
	         cancelBtnText: '取消'
//	         errorsText : '提示'
//	         dirtyText: '您修改了考勤数据,请选择“保存”或“取消”，或按"EXC"键 取消、“Enter”键保存'
	    })  
    ], 
		tbar: [{
			xtype: 'button',
			text: '刷新',
			action: 'refresh'
		},
		'-'
		,{
			xtype: 'button',
			text: '添加',
			action: 'add'
		},
		'-'
		,{
			xtype: 'button',
			text: '删除',
			action: 'del'
			/*
		},
		'-'
		,{
			xtype : 'datefield',
			name : 'kq_start',
			fieldLabel : '查询时间',
			format : 'Y',
			value: new Date(),
			maxValue: new Date(),
			labelWidth: 75,
			editable : false
			*/
		}],
//	selModel: {selType:'checkboxmodel' }, //单元格
	selModel: {selType:'rowmodel' }, //行
	bbar : [{ 
		xtype: 'pagingtoolbar',
		store:'DictWorkDay', 
		displayInfo: true 
		}],	
	 initComponent: function() {
        this.columns = [{
				header : "考勤时间",
				dataIndex : 'kq_date',
				align : 'right',
				width: 250,
				editor:{  
                        allowBlank:false,
                        labelAlign: 'right',
                        xtype: 'datefield',
                        editable: false,
                        format: 'Ym'
                        }
			}, {
				header : "工作天数",
				dataIndex : 'kq_work_days',
				align : 'right',
				width: 250,
				editor:{  
//                        allowBlank:false,
                        xtype: 'numberfield',
                        labelAlign: 'right',
                        minValue: 0,
                        maxValue: 31,
                        step: 1
                        } 
			}]
		this.callParent(arguments);
	}
})