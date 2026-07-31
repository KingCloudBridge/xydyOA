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
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '1，您是否清楚公司的组织架构及各部门设置？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常了解',name:'A01',inputValue: 'A5' },
					                        { boxLabel: '大概了解', name:'A01', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A01', inputValue: 'C3' },
					                        { boxLabel: '不太了解', name:'A01', inputValue: 'D2' },
					                        { boxLabel: '完全不知道',name:'A01', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2，您是否清楚部门的工作职责和任务？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常了解',name:'A02',inputValue: 'A5' },
					                        { boxLabel: '大概了解', name:'A02', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A02', inputValue: 'C3' },
					                        { boxLabel: '不太了解', name:'A02', inputValue: 'D2' },
					                        { boxLabel: '完全不知道',name:'A02', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '在日常工作当中是否存在部门间沟通不畅、职责不清晰现象？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '完全没有',name:'A03',inputValue: 'A5' },
					                        { boxLabel: '极少', name:'A03', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A03', inputValue: 'C3' },
					                        { boxLabel: '有时', name:'A03', inputValue: 'D2' },
					                        { boxLabel: '经常',name:'A03', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4，您对自己的工作内容和工作职责是否有清晰地了解？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常了解',name:'A04',inputValue: 'A5' },
					                        { boxLabel: '大概了解', name:'A04', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A04', inputValue: 'C3' },
					                        { boxLabel: '不太了解', name:'A04', inputValue: 'D2' },
					                        { boxLabel: '完全不知道',name:'A04', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5，主管领导是否合理公正分配您的工作？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常合理',name:'A05',inputValue: 'A5' },
					                        { boxLabel: '合理', name:'A05', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A05', inputValue: 'C3' },
					                        { boxLabel: '不太合理', name:'A05', inputValue: 'D2' },
					                        { boxLabel: '完全不合理',name:'A05', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6，主管领导是否主动和您沟通，了解您工作中的困难和思想状况？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '经常',name:'A06',inputValue: 'A5' },
					                        { boxLabel: '有时', name:'A06', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A06', inputValue: 'C3' },
					                        { boxLabel: '极少', name:'A06', inputValue: 'D2' },
					                        { boxLabel: '完全没有',name:'A06', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7，主管领导对您布置的工作时，工作要求是否明确？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常明确',name:'A07',inputValue: 'A5' },
					                        { boxLabel: '比较明确', name:'A07', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A07', inputValue: 'C3' },
					                        { boxLabel: '不明确', name:'A07', inputValue: 'D2' },
					                        { boxLabel: '很模糊',name:'A07', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8，主管领导的工作计划性较强还是较弱？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常强',name:'A08',inputValue: 'A5' },
					                        { boxLabel: '较强', name:'A08', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A08', inputValue: 'C3' },
					                        { boxLabel: '较弱', name:'A08', inputValue: 'D2' },
					                        { boxLabel: '无计划性',name:'A08', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'checkboxgroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '9，如果对工作存在疑问，您将采用以下几种方式（可多选）？',
					         		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '找机会与领导交流',name:'A09',inputValue: 'A0' },
					                        { boxLabel: '与同事私下交流', name:'A09', inputValue: 'B0' },
					                        { boxLabel: '找比较熟的公司高层交流', name:'A09', inputValue: 'C0' },
					                        { boxLabel: '说了也没用，发些牢骚泄火', name:'A09', inputValue: 'D0' },
					                        { boxLabel: '其他，自我消化',name:'A09', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '10，在工作中遇到困难，主管领导是否会提供有力的支持和帮助？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A10',inputValue: 'A5' },
					                        { boxLabel: '经常', name:'A10', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A10', inputValue: 'C3' },
					                        { boxLabel: '很少', name:'A10', inputValue: 'D2' },
					                        { boxLabel: '从不',name:'A10', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '11，工作中，您的主管领导是否对您经常予以表扬、鼓励和肯定？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A11',inputValue: 'A5' },
					                        { boxLabel: '经常', name:'A11', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A11', inputValue: 'C3' },
					                        { boxLabel: '很少', name:'A11', inputValue: 'D2' },
					                        { boxLabel: '从不',name:'A11', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '12，您的主管领导是否勇于承担责任？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A12',inputValue: 'A5' },
					                        { boxLabel: '经常', name:'A12', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A12', inputValue: 'C3' },
					                        { boxLabel: '很少', name:'A12', inputValue: 'D2' },
					                        { boxLabel: '从不',name:'A12', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '13，您认为公司在管理创新及改进方面的工作做得如何？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A13',inputValue: 'A5' },
					                        { boxLabel: '较好', name:'A13', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A13', inputValue: 'C3' },
					                        { boxLabel: '不好', name:'A13', inputValue: 'D2' },
					                        { boxLabel: '非常不好',name:'A13', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '14，您认为员工绩效评定是否公平？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '绩效结果与工作业绩完全对等，公平体现',name:'A14',inputValue: 'A5' },
					                        { boxLabel: '绩效结果基本能反映工作业绩', name:'A14', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A14', inputValue: 'C3' },
					                        { boxLabel: '对绩效结果偶尔有异议', name:'A14', inputValue: 'D2' },
					                        { boxLabel: '对绩效结果存在很大的异议',name:'A14', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '15，公司是否为您提供了增加经验和成长的机会？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '经常',name:'A15',inputValue: 'A5' },
					                        { boxLabel: '有时', name:'A15', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A15', inputValue: 'C3' },
					                        { boxLabel: '极少', name:'A15', inputValue: 'D2' },
					                        { boxLabel: '完全没有',name:'A15', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '16，在您需要协助时，其他部门给予以您的配合状况？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很配合',name:'A16',inputValue: 'A5' },
					                        { boxLabel: '比较配合', name:'A16', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A16', inputValue: 'C3' },
					                        { boxLabel: '不太配合', name:'A16', inputValue: 'D2' },
					                        { boxLabel: '完全没有配合',name:'A16', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '17，部门与部门的协作、同事与同事之间是否有争执现象？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '完全没有',name:'A17',inputValue: 'A5' },
					                        { boxLabel: '极少', name:'A17', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A17', inputValue: 'C3' },
					                        { boxLabel: '有时', name:'A17', inputValue: 'D2' },
					                        { boxLabel: '经常',name:'A17', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '18，您和同事的工作关系如何？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常融洽',name:'A18',inputValue: 'A5' },
					                        { boxLabel: '融洽', name:'A18', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A18', inputValue: 'C3' },
					                        { boxLabel: '不太融洽', name:'A18', inputValue: 'D2' },
					                        { boxLabel: '关系很差',name:'A18', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '19，您是否了解公司的员工晋升发展通道？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常了解',name:'A19',inputValue: 'A1' },
					                        { boxLabel: '大概了解', name:'A19', inputValue: 'B2' },
					                        { boxLabel: '一般', name:'A19', inputValue: 'C3' },
					                        { boxLabel: '不太了解', name:'A19', inputValue: 'D4' },
					                        { boxLabel: '完全不知道',name:'A19', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '20，与其他同类企业比较，公司的薪资待遇您是否感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A20',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A20', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A20', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A20', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A20', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '21，您对自己的收入与企业经营业绩的关联度是否感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A21',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A21', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A21', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A21', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A21', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '22，您对奖金在总收入中占得比例感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A22',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A22', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A22', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A22', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A22', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '23，与实际付出和能力相比，您对自己的报酬感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A23',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A23', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A23', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A23', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A23', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '24，您对公司的福利政策(手机餐补、节日礼品、体检、医疗基金等)感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A24',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A24', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A24', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A24', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A24', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '25，疫情期间，您对公司提供的防护用品，在家办公等各项措施是否满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A25',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A25', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A25', inputValue: 'C3' },
					                        { boxLabel: '不太满意', name:'A25', inputValue: 'D2' },
					                        { boxLabel: '完全不满意',name:'A25', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '26，您的努力和付出是否得到了公平公正的认可？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常同意',name:'A26',inputValue: 'A5' },
					                        { boxLabel: '同意', name:'A26', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A26', inputValue: 'C3' },
					                        { boxLabel: '不满意太同意', name:'A26', inputValue: 'D2' },
					                        { boxLabel: '完全不同意',name:'A26', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'checkboxgroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '27，目前的工作压力主要来源于以下几种情况？（可多选）',
					         		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '工作量太大',name:'A27',inputValue: 'A0' },
					                        { boxLabel: '工作流程繁杂', name:'A27', inputValue: 'B0' },
					                        { boxLabel: '与其他同事或领导沟通不畅', name:'A27', inputValue: 'C0' },
					                        { boxLabel: '工作要求不明确，导致工作翻工率大', name:'A27', inputValue: 'D0' },
					                        { boxLabel: '无前几项情况',name:'A27', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'checkboxgroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '28，下列1-4类情形，在您的部门比较常见？（可多选）',
					         		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '从不组织部门会议',name:'A28',inputValue: 'A0' },
					                        { boxLabel: '工作规划不明确', name:'A28', inputValue: 'B0' },
					                        { boxLabel: '领导经常交办任务后不管不问结果', name:'A28', inputValue: 'C0' },
					                        { boxLabel: '工作内容不清晰', name:'A28', inputValue: 'D0' },
					                        { boxLabel: '无前几项情况',name:'A28', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'checkboxgroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '29，以下哪3种方式能够更好提高您的积极性和创造性？（可多选）',
					         		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '提高或增加激励性工资收入',name:'A29',inputValue: 'A0' },
					                        { boxLabel: '给予挑战性的工作', name:'A29', inputValue: 'B0' },
					                        { boxLabel: '给予更多培训机会', name:'A29', inputValue: 'C0' },
					                        { boxLabel: '给予职位晋升', name:'A29', inputValue: 'D0' },
					                        { boxLabel: '其他',name:'A29', inputValue: 'E5' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '30，您认为目前的工作？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很合适，并且有信心、有能力做好',name:'A30',inputValue: 'A0' },
					                        { boxLabel: '是我喜欢的工作，但我的能力有所欠缺', name:'A30', inputValue: 'B0' },
					                        { boxLabel: '还可以，凑合', name:'A30', inputValue: 'C0' },
					                        { boxLabel: '不是我理想的工作，但我能够做好', name:'A30', inputValue: 'D0' },
					                        { boxLabel: '不太适合，希望换一个岗位',name:'A30', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'checkboxgroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '31，如果您可以自由决定的话，您会为您所服务的公司再工作多久？',
					         		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '3年以上',name:'A31',inputValue: 'A5' },
					                        { boxLabel: '1-2年', name:'A31', inputValue: 'B4' },
					                        { boxLabel: '半年-1年', name:'A31', inputValue: 'C3' },
					                        { boxLabel: '半年内', name:'A31', inputValue: 'D2' },
					                        { boxLabel: '随时辞职',name:'A31', inputValue: 'E1' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '32，您是否能很好的平衡工作与生活？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A32',inputValue: 'A5' },
					                        { boxLabel: '较好', name:'A32', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A32', inputValue: 'C3' },
					                        { boxLabel: '不好', name:'A32', inputValue: 'D2' },
					                        { boxLabel: '非常不好',name:'A32', inputValue: 'E1' }]
						       	},{
							        xtype: 'label',
							        text: '开放性问答题',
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
						         fieldLabel:'在工作上有哪些需求？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B22',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'由衷的希望您真诚的提出建议和意见，让公司在改善经营管理或提高员工满意度方面得以提升：'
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