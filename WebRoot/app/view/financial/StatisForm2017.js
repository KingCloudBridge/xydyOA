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
							        text: '请大家畅所欲言，如实地反映自己对各项问题的观点，谢谢。',
							        style: {
							            fontSize:'20px'
							        }
							    },{
						    		 xtype: 'radiogroup',
					         		 fieldLabel : '1.1 您对现在工作环境满意吗？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意',name:'A101',inputValue: 'A5' },
					                        { boxLabel: '满意', name:'A101', inputValue: 'B4' },
					                        { boxLabel: '一般', name:'A101', inputValue: 'C3' },
					                        { boxLabel: '不太满意',name:'A101', inputValue: 'D2' },
					                        { boxLabel: '很不满意',name:'A101', inputValue: 'E1' }]
						       	},{
			       					 xtype: 'radiogroup',
			       			 		 fieldLabel : '1.2 您经常和周围的同事聊天，并彼此关心。',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常赞同', name: 'A102', inputValue: 'A5' },
				                        { boxLabel: '同意',  name: 'A102', inputValue: 'B4' },
				                        { boxLabel: '一般', name: 'A102', inputValue: 'C3' },
				                        { boxLabel: '不同意',  name: 'A102', inputValue: 'D2' },
				                        { boxLabel: '强烈反对', name: 'A102', inputValue: 'E1' }]
							    },{
							    	 xtype: 'radiogroup',
			        		 		 fieldLabel : '1.3 您认为公司提供的整体环境有利于留住优秀人才吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常赞同', name: 'A103', inputValue: 'A5' },
				                        { boxLabel: '同意',  name: 'A103', inputValue: 'B4' },
				                        { boxLabel: '一般', name: 'A103', inputValue: 'C3' },
				                        { boxLabel: '不同意',  name: 'A103', inputValue: 'D2' },
				                        { boxLabel: '强烈反对', name: 'A103', inputValue: 'E1' }]
							    },{
							    	 xtype: 'radiogroup',
			        				 fieldLabel : '1.4 公司企业文化令您有认同感和归属感吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常赞同', name: 'A104', inputValue: 'A5' },
					                        { boxLabel: '同意',  name: 'A104', inputValue: 'B4' },
					                        { boxLabel: '一般', name: 'A104', inputValue: 'C3' },
					                        { boxLabel: '不同意',  name: 'A104', inputValue: 'D2' },
					                        { boxLabel: '强烈反对', name: 'A104', inputValue: 'E1' }]
								 },{
								 	 xtype: 'radiogroup',
			        				 fieldLabel : '1.5 和本地区其他企业工资水平相比，您对目前我们公司的工资满意吗？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意', name: 'A105', inputValue: 'A5' },
					                        { boxLabel: '满意',  name: 'A105', inputValue: 'B4' },
					                        { boxLabel: '一般', name: 'A105', inputValue: 'C3' },
					                        { boxLabel: '不太满意',  name: 'A105', inputValue: 'D2' },
					                        { boxLabel: '很不满意', name: 'A105', inputValue: 'E1' }]
								 },{
							 		 xtype: 'radiogroup',
			        				 fieldLabel : '1.6 如果不满意，您认为您的薪资每月应该增加多少才合理？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '增加3000元以上', name: 'A106', inputValue: 'A1' },
								            { boxLabel: '增加2-3000元',  name: 'A106', inputValue: 'B2' },
								            { boxLabel: '增加1-2000元', name: 'A106', inputValue: 'C3' },
								            { boxLabel: '增加500-1000元', name: 'A106', inputValue: 'D4' },
								            { boxLabel: '增加500以内', name: 'A106', inputValue: 'E5' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.7 您愿意公司依据您的工作绩效来确定收入吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '愿意', name: 'A107', inputValue: 'A5' },
								            { boxLabel: '不愿意',  name: 'A107', inputValue: 'B1'}]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.8 您希望从哪些方面考核您的绩效指标？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '工作能力', name: 'A108', inputValue: 'A5' },
								            { boxLabel: '工作过程',  name: 'A108', inputValue: 'B5' },
								            { boxLabel: '完成数量和质量', name: 'A108', inputValue: 'C5' },
								            { boxLabel: '所承担的责任', name: 'A108', inputValue: 'D5' },
								            { boxLabel: '配合同事的工作', name: 'A108', inputValue: 'E5' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.9 您认为自己的才能在目前的岗位上是否得以充分发挥？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '充分发挥', name: 'A109', inputValue: 'A5' },
								            { boxLabel: '发挥尚好',  name: 'A109', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'A109', inputValue: 'C3' },
								            { boxLabel: '有些没发挥', name: 'A109', inputValue: 'D2' },
								            { boxLabel: '完全没发挥', name: 'A109', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.10 这份工作让您学到不少新东西吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常赞同', name: 'A110', inputValue: 'A5' },
					                        { boxLabel: '同意',  name: 'A110', inputValue: 'B4' },
					                        { boxLabel: '一般', name: 'A110', inputValue: 'C3' },
					                        { boxLabel: '不同意',  name: 'A110', inputValue: 'D2' },
					                        { boxLabel: '强烈反对', name: 'A110', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.11 目前公司您的工作内容符合您的期望值吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常符合', name: 'A111', inputValue: 'A5' },
					                        { boxLabel: '部分符合',  name: 'A111', inputValue: 'B4' },
					                        { boxLabel: '一般', name: 'A111', inputValue: 'C3' },
					                        { boxLabel: '不太符合',  name: 'A111', inputValue: 'D2' },
					                        { boxLabel: '完全不符', name: 'A111', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.12 您对公司的奖惩制度满意吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意', name: 'A112', inputValue: 'A5' },
								            { boxLabel: '较满意',  name: 'A112', inputValue: 'B4' },
								            { boxLabel: '一般',  name: 'A112', inputValue: 'C3' },
								            { boxLabel: '不太满意',  name: 'A112', inputValue: 'D2' },
								            { boxLabel: '完全不满意', name: 'A112', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.13 您对公司的保险福利政策满意吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意', name: 'A113', inputValue: 'A5' },
								            { boxLabel: '较满意',  name: 'A113', inputValue: 'B4' },
								            { boxLabel: '一般',  name: 'A113', inputValue: 'C3' },
								            { boxLabel: '不太满意',  name: 'A113', inputValue: 'D2' },
								            { boxLabel: '完全不满意', name: 'A113', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.14 您认为公司现在最需要什么样的人才？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '管理人才', name: 'A114', inputValue: 'A5' },
								            { boxLabel: '销售人才',  name: 'A114', inputValue: 'B5' },
								            { boxLabel: '技术人才', name: 'A114', inputValue: 'C5' },
								            { boxLabel: '市场人才', name: 'A114', inputValue: 'D5' },
								            { boxLabel: '其他', name: 'A114', inputValue: 'E5' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.15 您提过改进本岗位工作的有效建议吗？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '提过', name: 'A115', inputValue: 'A5' },
								            { boxLabel: '未提过', name: 'A115', inputValue: 'B1' }]
								},{
									 xtype: 'radiogroup',
			        		 		 fieldLabel : '1.16 在您工作出色的时候，您的上级领导会及时表扬您。',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel:  '非常同意', name: 'A116', inputValue: 'A5' },
							                 { boxLabel: '同意', name: 'A116', inputValue: 'B4' },
							                 { boxLabel: '一般', name: 'A116', inputValue: 'C3' },
							                 { boxLabel: '不太同意', name: 'A116', inputValue: 'D2' },
			            					{ boxLabel: '完全不同意', name: 'A116', inputValue: 'E1' }]
						        },{
			       					 xtype: 'radiogroup',
			        				 fieldLabel : '1.17 您是否有机会向上级领导畅谈您的感受与看法？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A117', inputValue: 'A5' },
								            { boxLabel: '经常',  name: 'A117', inputValue: 'B4' },
								            { boxLabel: '偶尔', name: 'A117', inputValue: 'C3' },
								            { boxLabel: '极少', name: 'A117', inputValue: 'D2' },
								            { boxLabel: '几乎没有', name: 'A117', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        			     fieldLabel : '1.18 您的直接领导是否注重对下级的培养？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常重视', name: 'A118', inputValue: 'A5' },
								            { boxLabel: '较重视',  name: 'A118', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'A118', inputValue: 'C3' },
								            { boxLabel: '不太重视', name: 'A118', inputValue: 'D2' },
								            { boxLabel: '完全不重视', name: 'A118', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.19 如果您对工作存在疑问，您将如何做？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '找机会与领导交流', name: 'A119', inputValue: 'A5' },
							                 { boxLabel: '与较好的同事交流', name: 'A119', inputValue: 'B4' },
							                 { boxLabel: '不说也不提', name: 'A119', inputValue: 'C1' },
							                 { boxLabel: '说了也没用，发牢骚', name: 'A119', inputValue: 'D1' },
								            { boxLabel: '其他', name: 'A119', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.20 您对主管领导是否满意？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很满意', name: 'A120', inputValue: 'A5' },
								            { boxLabel: '较满意',  name: 'A120', inputValue: 'B4' },
											{ boxLabel: '一般',  name: 'A120', inputValue: 'C3' },
											{ boxLabel: '不太满意',  name: 'A120', inputValue: 'D2' },
								            { boxLabel: '完全不满意', name: 'A120', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        		 		 fieldLabel : '1.21 您认为您的主管领导管理的公平吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常公平', name: 'A121', inputValue: 'A5' },
								            { boxLabel: '较公平',  name: 'A121', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'A121', inputValue: 'C3' },
								            { boxLabel: '不太公平', name: 'A121', inputValue: 'D2' },
								            { boxLabel: '很不公平', name: 'A121', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.22 您认为公司组织的培训能够满足您的工作需要吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '完全足够', name: 'A122', inputValue: 'A5' },
								            { boxLabel: '基本能满足',  name: 'A122', inputValue: 'B3' },
								            { boxLabel: '不能', name: 'A122', inputValue: 'C1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.23 工作中遇到困难，上司和同事能够提供有利的支持和协助吗？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A123', inputValue: 'A5' },
								            { boxLabel: '经常',  name: 'A123', inputValue: 'B4' },
								            { boxLabel: '偶尔', name: 'A123', inputValue: 'C3' },
								            { boxLabel: '极少', name: 'A123', inputValue: 'D2' },
								            { boxLabel: '几乎没有',  name: 'A123', inputValue: 'E1' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '1.24 您认为我们公司的风险可能来至哪方面？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '市场开发不力', name: 'A124', inputValue: 'A5' },
								            { boxLabel: '决策缓慢，风格保守',  name: 'A124', inputValue: 'B5' },
								            { boxLabel: '人员素质不高', name: 'A124', inputValue: 'C5' },
								            { boxLabel: '缺乏创新精神', name: 'A124', inputValue: 'D5' },
								            { boxLabel: '执行不力',  name: 'A124', inputValue: 'E5' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '1.25 假如将来有一天您想离开公司，主要的原因是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '个人发展方向', name: 'A125', inputValue: 'A1' },
								            { boxLabel: '工作压力',  name: 'A125', inputValue: 'B1' },
								            { boxLabel: '酬薪福利', name: 'A125', inputValue: 'C1' },
								            { boxLabel: '人际矛盾',  name: 'A125', inputValue: 'D1' },
								            { boxLabel: '其他',  name: 'A125', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        			 	 fieldLabel : '1.26 您认为在公司工作有没有发展前途？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '有', name: 'A126', inputValue: 'A5' },
								            { boxLabel: '说不清',  name: 'A126', inputValue: 'B3' },
								            { boxLabel: '没有', name: 'A126', inputValue: 'C1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '1.27 在部门里，您认为您的工作奉献是否受到重视？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '深受重视', name: 'A127', inputValue: 'A5' },
								            { boxLabel: '较重视',  name: 'A127', inputValue: 'B4' },
								            { boxLabel: '既不重视也不轻视', name: 'A127', inputValue: 'C3' },
								            { boxLabel: '受到轻视', name: 'A127', inputValue: 'D2' },
								            { boxLabel: '被无视',  name: 'A127', inputValue: 'E1' }]
								},{
							        xtype: 'label',
							        text: '在您看来，工作中以下内容的重要性程度如何？（单选题）',
							        style: {
							            fontSize:'20px'
							        }
							    },{
				    				 xtype: 'radiogroup',
			        				 fieldLabel : '2.1 工作有乐趣（内容、范围、复杂）',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B201', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B201', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B201', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B201', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B201', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.2 能够充分发挥和提高个人能力',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B202', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B202', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B202', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B202', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B202', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.3 上级领导关心',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B203', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B203', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B203', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B203', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B203', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.4 周围有合得来的不错的同事',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B204', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B204', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B204', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B204', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B204', inputValue: 'E1' }]
								},{
					 				 xtype: 'radiogroup',
			        				 fieldLabel : '2.5 公司规章制度合理、公平',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B205', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B205', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B205', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B205', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B205', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.6 工作待遇好',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B206', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B206', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B206', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B206', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B206', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.7 奖罚分明',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B207', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B207', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B207', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B207', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B207', inputValue: 'E1' }]
								},{ 
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.8 受到公司重视',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B208', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B208', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B208', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B208', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B208', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '2.9 工作环境整洁',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很重要', name: 'B209', inputValue: 'A5' },
								            { boxLabel: '重要',  name: 'B209', inputValue: 'B4' },
								            { boxLabel: '一般', name: 'B209', inputValue: 'C3' },
								            { boxLabel: '不太重要', name: 'B209', inputValue: 'D2' },
								            { boxLabel: '完全不重要',  name: 'B209', inputValue: 'E1' }]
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
        						 name : 'C301',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'3.1 您认为公司目前存在哪些问题？其中最迫切需要解决的三件事情是什么？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'C302',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'3.2 您认为公司的各项制度存在那些缺陷？如何改进？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'C303',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'3.3 您认为公司应该加强哪些方面的培训？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'C304',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'3.4 您还有哪些意见和建议，请说明。'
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