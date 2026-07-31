Ext.define('XYDYOA.view.financial.StatisForm', {
	extend: 'Ext.panel.Panel',
	alias: 'widget.statisform',
	region: 'center',
	width:1300,
	height:700,
	autoScroll:true,
	initComponent: function() {
	  	this.items = [{
				  		xtype: 'form',
						items: [{
							        xtype: 'label',
							        text: '1.工作本身',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1.1您对本人的工作岗位是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A01',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A01', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A01', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A01', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A01', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1.2您对您与工作的匹配程度是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A02',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A02', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A02', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A02', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A02', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1.3您的工作是否符合个人志趣？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很符合',name:'A03',inputValue: 'A5' },
					                        { boxLabel: '符合', name:'A03', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A03', inputValue: 'C3' },
					                        { boxLabel: '不符合', name:'A03', inputValue: 'D2' },
					                        { boxLabel: '很不符合',name:'A03', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1.4您对您岗位职责和权限划分是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A04',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A04', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A04', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A04', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A04', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1.5您的工作是否使您有个人成就感？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A05',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A05', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A05', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A05', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A05', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '2.工作回报与发展',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.1您对您目前的薪资水平是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A06',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A06', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A06', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A06', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A06', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.2您对公司报酬、奖励的公平性是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A07',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A07', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A07', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A07', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A07', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.3您认为公司的激励奖励制度完善吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很完善',name:'A08',inputValue: 'A5' },
					                        { boxLabel: '完善', name:'A08', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A08', inputValue: 'C3' },
					                        { boxLabel: '不完善', name:'A08', inputValue: 'D2' },
					                        { boxLabel: '很不完善',name:'A08', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.4您对当前员工的福利政策是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A09',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A09', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A09', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A09', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A09', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.5您对个人职场发展情况是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A10',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A10', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A10', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A10', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A10', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.6您认为公司为您提供成长和发展机会吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A11',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A11', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A11', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A11', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A11', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.7您是否认为目前的工作具有挑战性？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A12',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A12', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A12', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A12', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A12', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.8未来一年，您是否希望参加更多的培训？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A13',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A13', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A13', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A13', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A13', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.9如果您负责一个项目，您能获得足够的资源去完成工作吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A14',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A14', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A14', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A14', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A14', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.10即使不增加报酬，只有对您发展有利，您仍愿意承担更多的压力？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A15',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A15', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A15', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A15', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A15', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.11在您部门，每人都很明确自己的工作职责，且密切合作完成工作？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A16',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A16', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A16', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A16', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A16', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.12您认为其他部门都真正了解你们在做什么？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A17',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A17', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A17', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A17', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A17', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.13如果部门间沟通良好，您的工作效率可以提高？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A18',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A18', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A18', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A18', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A18', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.14您是否认为您受到多重领导？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A19',inputValue: 'A1' },
					                        { boxLabel: '同意', name:'A19', inputValue: 'B2' },
					                        { boxLabel: '一般', name:'A19', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A19', inputValue: 'D4' },
					                        { boxLabel: '很不同意',name:'A19', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2.15您希望在公司长期工作吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A20',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A20', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A20', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A20', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A20', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '3.领导管理',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.1您对公司领导层管理者的管理能力和水平是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A21',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A21', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A21', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A21', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A21', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.2您对直接上级的管理能力和水平是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A22',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A22', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A22', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A22', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A22', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.3您对领导的亲和力和决策力是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A23',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A23', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A23', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A23', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A23', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.4您对管理层对员工执行工作提供的支持程度是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A24',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A24', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A24', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A24', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A24', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.5您对公司的职位晋升是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A25',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A25', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A25', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A25', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A25', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.6您对领导和员工之间的沟通交流情况是否满意?',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A26',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A26', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A26', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A26', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A26', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.7您很信任您的主管领导，在您需要帮助时总能帮助您？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A27',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A27', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A27', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A27', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A27', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.8您很愿意向主管领导或管理层提出更好的意见或建议？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A28',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A28', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A28', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A28', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A28', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.9主管领导与您说话时的表情、语气和态度让您感到不舒服？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A29',inputValue: 'A1' },
					                        { boxLabel: '同意', name:'A29', inputValue: 'B2' },
					                        { boxLabel: '一般', name:'A29', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A29', inputValue: 'D4' },
					                        { boxLabel: '很不同意',name:'A29', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.10您觉得您的主管领导很官僚，并不真正了解您工作具体情况?',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A30',inputValue: 'A1' },
					                        { boxLabel: '同意', name:'A30', inputValue: 'B2' },
					                        { boxLabel: '一般', name:'A30', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A30', inputValue: 'D4' },
					                        { boxLabel: '很不同意',name:'A30', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3.11您总是有机会向上级畅谈您的感受和看法？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A31',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A31', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A31', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A31', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A31', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '4.工作环境与背景',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.1公司的工作环境、设施的健康和安全防护措施是否令您满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A32',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A32', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A32', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A32', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A32', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.2您对公司提供的工作中需要的资源(材料、设备、工具)是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A33',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A33', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A33', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A33', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A33', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.3您对公司的作息时间(上下班时间，加班制度等)是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A34',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A34', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A34', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A34', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A34', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.4您是否及时了解公司各种管理制度和文件？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很了解',name:'A35',inputValue: 'A5' },
					                        { boxLabel: '了解', name:'A35', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A35', inputValue: 'C3' },
					                        { boxLabel: '不了解', name:'A35', inputValue: 'D2' },
					                        { boxLabel: '完全不了解',name:'A35', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.5您对公司文娱活动的安排感到满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A36',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A36', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A36', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A36', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A36', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.6您提出的合理化建议，公司对合理化建议的处理和态度令您满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A37',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A37', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A37', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A37', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A37', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4.7您对公司的环境卫生满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A38',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A38', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A38', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A38', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A38', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '5.工作关系',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5.1您对同事间的沟通和配合是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A39',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A39', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A39', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A39', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A39', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5.2您对周围同事的工作责任感和主动性满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A40',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A40', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A40', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A40', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A40', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5.3您认为公司员工是否得到公正对待？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A41',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A41', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A41', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A41', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A41', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5.4您认为公司团队协作是否默契？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A42',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A42', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A42', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A42', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A42', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5.5您对公司人员分工是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A43',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A43', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A43', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A43', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A43', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '6.薪资福利',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.1与其他同类公司比较，公司的薪资福利设置是否合理？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常合理',name:'A44',inputValue: 'A5' },
					                        { boxLabel: '合理', name:'A44', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A44', inputValue: 'C3' },
					                        { boxLabel: '不合理', name:'A44', inputValue: 'D2' },
					                        { boxLabel: '很不合理',name:'A44', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.2您认为公司薪资与业绩的关系设置是否合理？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常合理',name:'A45',inputValue: 'A5' },
					                        { boxLabel: '合理', name:'A45', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A45', inputValue: 'C3' },
					                        { boxLabel: '不合理', name:'A45', inputValue: 'D2' },
					                        { boxLabel: '很不合理',name:'A45', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.3您认为公司薪资与能力关系设置是否合理？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常合理',name:'A46',inputValue: 'A5' },
					                        { boxLabel: '合理', name:'A46', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A46', inputValue: 'C3' },
					                        { boxLabel: '不合理', name:'A46', inputValue: 'D2' },
					                        { boxLabel: '很不合理',name:'A46', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.4您对公司目前的薪资福利感受是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A47',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A47', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A47', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A47', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A47', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.5您对公司提成/奖金的计算给付是否感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A48',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A48', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A48', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A48', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A48', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.6您对薪资收入是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A49',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A49', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A49', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A49', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A49', inputValue: 'E1' }]
						       	},{
					        		 xtype: 'checkboxgroup',
					        		 labelSeparator: '', // 去掉laebl中的冒号
					        		 fieldLabel : '6.7如果您对酬薪不满，主要原因是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '与同事比较，不公平',name:'A50',inputValue: 'A3' },
					                        { boxLabel: '与市场同等职位比较，不公平', name:'A50', inputValue: 'B3' },
					                        { boxLabel: '我的能力责任增加，收入没有相应增加', name:'A50', inputValue: 'C3' },
					                        { boxLabel: '不适应公司酬薪政策', name:'A50', inputValue: 'D3' },
					                        { boxLabel: '其他',name:'A50', inputValue: 'E3' }]
						       	},{
						       		 xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
					        		 fieldLabel : '6.8您认为公司酬薪设置，最重要考虑到因素是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '工作经验与能力',name:'A51',inputValue: 'A3' },
					                        { boxLabel: '学历与相关证书', name:'A51', inputValue: 'B3' },
					                        { boxLabel: '绩效考评结果', name:'A51', inputValue: 'C3' },
					                        { boxLabel: '公司服务的年限', name:'A51', inputValue: 'D3' },
					                        { boxLabel: '不希望有差别',name:'A51', inputValue: 'E3' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6.9相对提高工资，您更愿意公司改善福利，使您生活更有保障？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A52',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A52', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A52', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A52', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A52', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '7.整体满意度',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7.1您对公司文化是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A53',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A53', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A53', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A53', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A53', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7.2您对公司组织结构的设置是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A54',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A54', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A54', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A54', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A54', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7.3您对公司各项规章制度的实施效果感到满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A55',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A55', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A55', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A55', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A55', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7.4对您来说，您对公司有认同感和归属感吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A56',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A56', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A56', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A56', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A56', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7.5您对公司及行业的发展前景是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A57',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A57', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A57', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A57', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A57', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '8.其他',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8.1您认为公司有必要对员工进行考评，让管理层了解每位员工的工作业绩吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很同意',name:'A58',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A58', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A58', inputValue: 'C3' },
					                        { boxLabel: '不同意', name:'A58', inputValue: 'D2' },
					                        { boxLabel: '很不同意',name:'A58', inputValue: 'E1' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.2如果要进行绩效考评，您认为应考评？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '工作效率',name:'A59',inputValue: 'A3' },
					                        { boxLabel: '工作质量', name:'A59', inputValue: 'B3' },
					                        { boxLabel: '工作过程', name:'A59', inputValue: 'C3' },
					                        { boxLabel: '工作态度', name:'A59', inputValue: 'D3' },
					                        { boxLabel: '工作能力',name:'A59', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.3对于我，选择职业时重要的因素有？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '酬薪福利',name:'A60',inputValue: 'A3' },
					                        { boxLabel: '提高能力的机会', name:'A60', inputValue: 'B3' },
					                        { boxLabel: '人际关系', name:'A60', inputValue: 'C3' },
					                        { boxLabel: '工作成就感', name:'A60', inputValue: 'D3' },
					                        { boxLabel: '上班地点和环境',name:'A60', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.4您认为公司最具竞争力的是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '市场',name:'A61',inputValue: 'A3' },
					                        { boxLabel: '管理', name:'A61', inputValue: 'B3' },
					                        { boxLabel: '技术', name:'A61', inputValue: 'C3' },
					                        { boxLabel: '人才培养', name:'A61', inputValue: 'D3' },
					                        { boxLabel: '酬薪福利',name:'A61', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.5您最希望通过什么方式奖励员工的出色表现？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '加薪',name:'A62',inputValue: 'A3' },
					                        { boxLabel: '奖金', name:'A62', inputValue: 'B3' },
					                        { boxLabel: '表彰', name:'A62', inputValue: 'C3' },
					                        { boxLabel: '升职', name:'A62', inputValue: 'D3' },
					                        { boxLabel: '培训',name:'A62', inputValue: 'E3' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8.6您对当前工作量的看法是？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常多',name:'A63',inputValue: 'A1' },
					                        { boxLabel: '比较多', name:'A63', inputValue: 'B2' },
					                        { boxLabel: '刚好', name:'A63', inputValue: 'C3' },
					                        { boxLabel: '可协调', name:'A63', inputValue: 'D4' },
					                        { boxLabel: '太少',name:'A63', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8.7您对公司在开展集体活动、娱乐活动、精神文化活动方面是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很满意',name:'A64',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A64', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A64', inputValue: 'C3' },
					                        { boxLabel: '不满意', name:'A64', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A64', inputValue: 'E1' }]
						       	},{
						       		 xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.8公司目前最吸引您的是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '福利好',name:'A65',inputValue: 'A3' },
					                        { boxLabel: '收入不错', name:'A65', inputValue: 'B3' },
					                        { boxLabel: '关系融洽', name:'A65', inputValue: 'C3' },
					                        { boxLabel: '能发挥才能', name:'A65', inputValue: 'D3' },
					                        { boxLabel: '工作有兴趣',name:'A65', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.9您对公司最不满意的地方是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '福利',name:'A66',inputValue: 'A3' },
					                        { boxLabel: '收入', name:'A66', inputValue: 'B3' },
					                        { boxLabel: '同事关系', name:'A66', inputValue: 'C3' },
					                        { boxLabel: '不能发挥', name:'A66', inputValue: 'D3' },
					                        { boxLabel: '升职加薪',name:'A66', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.10您认为公司存在的主要问题是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '人际关系复杂',name:'A67',inputValue: 'A3' },
					                        { boxLabel: '制度不健全', name:'A67', inputValue: 'B3' },
					                        { boxLabel: '薪资不合理', name:'A67', inputValue: 'C3' },
					                        { boxLabel: '职权不清分配不均', name:'A67', inputValue: 'D3' },
					                        { boxLabel: '沟通不畅',name:'A67', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.11促使您在公司中努力工作的动机是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '得到更好的待遇',name:'A68',inputValue: 'A3' },
					                        { boxLabel: '对工作的热爱和兴趣', name:'A68', inputValue: 'B3' },
					                        { boxLabel: '完成上级交代的任务', name:'A68', inputValue: 'C3' },
					                        { boxLabel: '为将来的晋升', name:'A68', inputValue: 'D3' },
					                        { boxLabel: '体现自身价值',name:'A68', inputValue: 'E3' }]
						       	},{
						       		xtype: 'checkboxgroup',
						       		labelSeparator: '', // 去掉laebl中的冒号
			        				 fieldLabel : '8.12您认为当前人事管理最大的问题是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '招聘',name:'A69',inputValue: 'A3' },
					                        { boxLabel: '培训', name:'A69', inputValue: 'B3' },
					                        { boxLabel: '酬薪', name:'A69', inputValue: 'C3' },
					                        { boxLabel: '绩效考评', name:'A69', inputValue: 'D3' },
					                        { boxLabel: '员工活动',name:'A69', inputValue: 'E3' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8.13您对将来的想法是？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '继续服务公司',name:'A70',inputValue: 'A3' },
					                        { boxLabel: '可能跳槽', name:'A70', inputValue: 'B3' },
					                        { boxLabel: '辞职，回老家找工作', name:'A70', inputValue: 'C3' },
					                        { boxLabel: '边做边看', name:'A70', inputValue: 'D3' },
					                        { boxLabel: '难说',name:'A70', inputValue: 'E3' }]
						       	},{
							        xtype: 'label',
							        text: '9.开放性问答题',
							        style: {
							            fontSize:'20px'
							        }
							    },{
				            	 xtype:'textarea',
				            	 //regex: /^[\u4E00-\u9FA5]+$/,
				            	 allowBlank : false,
        						 name : 'B21',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'9.1 您对目前公司实施的工资方案的建议和意见？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B22',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'9.2 您认为公司目前的福利政策还需要进行哪方面改善？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B23',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'9.3 您希望公司未来做哪些方面的工作？(公司战略规划，企业文化建设、员工职业规划、沟通渠道等等)'
							  },{
							  	xtype: 'button',
            					text : '<p style="font-size:30px;color:green">提交</p>',
            					aciton:'save',
            					width:400,
            					style:{marginLeft: '500px'}
							  }]
	  				}],	
	  	this.callParent(arguments);
  	}
})