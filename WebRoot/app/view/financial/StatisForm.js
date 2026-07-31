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
					         		 fieldLabel : '1，您对自己的工作内容和工作职责是否有清晰地了解？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常了解',name:'A01',inputValue: 'A4' },
					                        { boxLabel: '大概了解', name:'A01', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A01', inputValue: 'C2' },
					                        { boxLabel: '不太了解', name:'A01', inputValue: 'D1' },
					                        { boxLabel: '完全不知道',name:'A01', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '2，主管领导是否主动和您沟通，了解您工作中的困难和思想状况？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '经常',name:'A02',inputValue: 'A4' },
					                        { boxLabel: '有时', name:'A02', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A02', inputValue: 'C2' },
					                        { boxLabel: '极少', name:'A02', inputValue: 'D1' },
					                        { boxLabel: '完全没有',name:'A02', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '3，主管领导对您布置的工作时，工作要求是否明确？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常明确',name:'A03',inputValue: 'A4' },
					                        { boxLabel: '比较明确', name:'A03', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A03', inputValue: 'C2' },
					                        { boxLabel: '不明确', name:'A03', inputValue: 'D1' },
					                        { boxLabel: '很模糊',name:'A03', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '4，主管领导的工作计划性较强还是较弱？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常强',name:'A04',inputValue: 'A4' },
					                        { boxLabel: '较强', name:'A04', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A04', inputValue: 'C2' },
					                        { boxLabel: '较弱', name:'A04', inputValue: 'D1' },
					                        { boxLabel: '无计划性',name:'A04', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '5，在工作中遇到困难，主管领导是否会提供有力的支持和帮助？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A05',inputValue: 'A4' },
					                        { boxLabel: '经常', name:'A05', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A05', inputValue: 'C2' },
					                        { boxLabel: '很少', name:'A05', inputValue: 'D1' },
					                        { boxLabel: '从不',name:'A05', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '6，工作中，您的主管领导是否对您经常予以表扬、鼓励和肯定？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A06',inputValue: 'A4' },
					                        { boxLabel: '经常', name:'A06', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A06', inputValue: 'C2' },
					                        { boxLabel: '很少', name:'A06', inputValue: 'D1' },
					                        { boxLabel: '从不',name:'A06', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '7，您的主管领导是否勇于承担责任？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '总是',name:'A07',inputValue: 'A4' },
					                        { boxLabel: '经常', name:'A07', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A07', inputValue: 'C2' },
					                        { boxLabel: '很少', name:'A07', inputValue: 'D1' },
					                        { boxLabel: '从不',name:'A07', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '8，您认为公司在管理创新及改进方面的工作做得如何？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A08',inputValue: 'A4' },
					                        { boxLabel: '较好', name:'A08', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A08', inputValue: 'C2' },
					                        { boxLabel: '不好', name:'A08', inputValue: 'D1' },
					                        { boxLabel: '非常不好',name:'A08', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '9，您认为员工绩效评定是否公平？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '绩效结果与工作业绩完全对等，公平体现',name:'A09',inputValue: 'A4' },
					                        { boxLabel: '绩效结果基本能反映工作业绩', name:'A09', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A14', inputValue: 'C2' },
					                        { boxLabel: '对绩效结果偶尔有异议', name:'A09', inputValue: 'D1' },
					                        { boxLabel: '对绩效结果存在很大的异议',name:'A09', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '10，公司是否为您提供了增加经验和成长的机会？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '经常',name:'A10',inputValue: 'A4' },
					                        { boxLabel: '有时', name:'A10', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A10', inputValue: 'C2' },
					                        { boxLabel: '极少', name:'A10', inputValue: 'D1' },
					                        { boxLabel: '完全没有',name:'A10', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '11，在您需要协助时，其他部门给予以您的配合状况？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很配合',name:'A11',inputValue: 'A4' },
					                        { boxLabel: '比较配合', name:'A11', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A11', inputValue: 'C2' },
					                        { boxLabel: '不太配合', name:'A11', inputValue: 'D1' },
					                        { boxLabel: '完全没有配合',name:'A11', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '12，部门与部门的协作、同事与同事之间是否有争执现象？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '完全没有',name:'A12',inputValue: 'A4' },
					                        { boxLabel: '极少', name:'A12', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A12', inputValue: 'C2' },
					                        { boxLabel: '有时', name:'A12', inputValue: 'D1' },
					                        { boxLabel: '经常',name:'A12', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '13，您和同事的工作关系如何？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常融洽',name:'A13',inputValue: 'A4' },
					                        { boxLabel: '融洽', name:'A13', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A13', inputValue: 'C2' },
					                        { boxLabel: '不太融洽', name:'A13', inputValue: 'D1' },
					                        { boxLabel: '关系很差',name:'A13', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '14，与其他同类企业比较，公司的薪资待遇您是否感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A14',inputValue: 'A4' },
					                        { boxLabel: '满意', name:'A14', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A14', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A14', inputValue: 'D1' },
					                        { boxLabel: '完全不满意',name:'A14', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '15，您对自己的收入与企业经营业绩的关联度是否感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A15',inputValue: 'A4' },
					                        { boxLabel: '满意', name:'A15', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A15', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A15', inputValue: 'D1' },
					                        { boxLabel: '完全不满意',name:'A15', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '16，与实际付出和能力相比，您对自己的报酬感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A16',inputValue: 'A4' },
					                        { boxLabel: '满意', name:'A16', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A16', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A16', inputValue: 'D1' },
					                        { boxLabel: '完全不满意',name:'A16', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '17，您对公司的福利政策(手机餐补、节日礼品、体检、医疗基金等)感到满意？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常满意',name:'A17',inputValue: 'A4' },
					                        { boxLabel: '满意', name:'A17', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A17', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A17', inputValue: 'D1' },
					                        { boxLabel: '完全不满意',name:'A17', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '18，您的努力和付出是否得到了公平公正的认可？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常同意',name:'A18',inputValue: 'A4' },
					                        { boxLabel: '同意', name:'A18', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A18', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A18', inputValue: 'D1' },
					                        { boxLabel: '完全不同意',name:'A18', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '19，您认为自己的才能在目前的岗位上是否得以充分发挥？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常同意',name:'A19',inputValue: 'A4' },
					                        { boxLabel: '同意', name:'A19', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A19', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A19', inputValue: 'D1' },
					                        { boxLabel: '完全不同意',name:'A19', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '20，您认为自己的才能在目前的岗位上是否得以充分发挥？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常同意',name:'A20',inputValue: 'A4' },
					                        { boxLabel: '同意', name:'A20', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A20', inputValue: 'C2' },
					                        { boxLabel: '不太满意', name:'A20', inputValue: 'D1' },
					                        { boxLabel: '完全不同意',name:'A20', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '21，您认为目前的工作？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '很合适，并且有信心、有能力做好',name:'A21',inputValue: 'A4' },
					                        { boxLabel: '是我喜欢的工作，但我的能力有所欠缺', name:'A21', inputValue: 'B3' },
					                        { boxLabel: '还可以，凑合', name:'A21', inputValue: 'C2' },
					                        { boxLabel: '不是我理想的工作，但我能够做好', name:'A21', inputValue: 'D1' },
					                        { boxLabel: '不太适合，希望换一个岗位',name:'A21', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '22，如果您可以自由决定的话，您会为您所服务的公司再工作多久？',
					         		 labelAlign:'top',
					         		defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '3年以上',name:'A22',inputValue: 'A4' },
					                        { boxLabel: '1-2年', name:'A22', inputValue: 'B3' },
					                        { boxLabel: '半年-1年', name:'A22', inputValue: 'C2' },
					                        { boxLabel: '半年内', name:'A22', inputValue: 'D1' },
					                        { boxLabel: '随时辞职',name:'A22', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '23，您是否能很好的平衡工作与生活？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A23',inputValue: 'A4' },
					                        { boxLabel: '较好', name:'A23', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A23', inputValue: 'C2' },
					                        { boxLabel: '不好', name:'A23', inputValue: 'D1' },
					                        { boxLabel: '非常不好',name:'A23', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '24，您认为在公司工作有没有发展前途？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A24',inputValue: 'A4' },
					                        { boxLabel: '较好', name:'A24', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A24', inputValue: 'C2' },
					                        { boxLabel: '不好', name:'A24', inputValue: 'D1' },
					                        { boxLabel: '非常不好',name:'A24', inputValue: 'E0' }]
						       	},{
						    		 xtype: 'radiogroup',
						    		 labelSeparator: '', // 去掉laebl中的冒号
					         		 fieldLabel : '25，总体对公司的满意度？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常好',name:'A25',inputValue: 'A4' },
					                        { boxLabel: '较好', name:'A25', inputValue: 'B3' },
					                        { boxLabel: '一般', name:'A25', inputValue: 'C2' },
					                        { boxLabel: '不好', name:'A25', inputValue: 'D1' },
					                        { boxLabel: '非常不好',name:'A25', inputValue: 'E0' }]
						       	},{
							        xtype: 'label',
							        text: '开放性问答题',
							        style: {
							            fontSize:'20px'
							        }
							    },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B21',
        						 width:1300,
								 height:80,
								 labelSeparator: '', 
								 labelWidth: 420, 
						         fieldLabel:'在工作中您最满意的是什么？最不满意的是什么？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B22',
        						 width:1300,
								 height:80,
								 labelSeparator: '', 
								 labelWidth: 420, 
						         fieldLabel:'您认为公司应该加强哪些方面的管理？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B23',
        						 width:1300,
								 height:80,
								 labelSeparator: '',
								 labelWidth: 420, 
						         fieldLabel:'您认为公司的各项制度存在那些缺陷？如何改进？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B24',
        						 width:1300,
								 height:80,
								 labelSeparator: '',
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