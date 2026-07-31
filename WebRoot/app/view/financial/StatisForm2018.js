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
					         		 fieldLabel : '1 您对目前从事的工作是否有成就感？',
					         		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常多',name:'A01',inputValue: 'A4' },
					                        { boxLabel: '有一些', name:'A01', inputValue: 'B3' },
					                        { boxLabel: '可能有', name:'A01', inputValue: 'C2' },
					                        { boxLabel: '完全没有',name:'A01', inputValue: 'D1' }]
						       	},{
			       					 xtype: 'radiogroup',
			       			 		 fieldLabel : '2 您对您的工作内容和职责是否了解？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A02', inputValue: 'A4' },
				                        { boxLabel: '经常',  name: 'A02', inputValue: 'B3' },
				                        { boxLabel: '偶尔', name: 'A02', inputValue: 'C2' },
				                        { boxLabel: '从不',  name: 'A02', inputValue: 'D1' }]
							    },{
							    	 xtype: 'radiogroup',
			        		 		 fieldLabel : '3 您的工作是否被合理公正分配？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A03', inputValue: 'A4' },
				                        { boxLabel: '经常',  name: 'A03', inputValue: 'B3' },
				                        { boxLabel: '偶尔', name: 'A03', inputValue: 'C2' },
				                        { boxLabel: '从不',  name: 'A03', inputValue: 'D1' }]
							    },{
							    	 xtype: 'radiogroup',
			        				 fieldLabel : '4 您是否会制定工作计划？此计划是否有用？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是计划并有用', name: 'A04', inputValue: 'A4' },
					                        { boxLabel: '经常计划并有用',  name: 'A04', inputValue: 'B3' },
					                        { boxLabel: '偶尔计划没多大用', name: 'A04', inputValue: 'C2' },
					                        { boxLabel: '从不计划',  name: 'A04', inputValue: 'D1' }]
								 },{
								 	 xtype: 'radiogroup',
			        				 fieldLabel : '5 您对工作强度的感受如何？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很紧迫', name: 'A05', inputValue: 'A1' },
					                        { boxLabel: '较紧迫',  name: 'A05', inputValue: 'B2' },
					                        { boxLabel: '一般', name: 'A05', inputValue: 'C3' },
					                        { boxLabel: '较轻松',  name: 'A05', inputValue: 'D4' },
					                        { boxLabel: '很轻松', name: 'A05', inputValue: 'E5' }]
								 },{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '6 目前的工作压力主要来源于？（多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:1200,
					                 items:[{ boxLabel: '工作量太大', name: 'A06', inputValue: 'A1' },
								            { boxLabel: '工作精细化程度高',  name: 'A06', inputValue: 'B1' },
								            { boxLabel: '工作内容与职责变化太快', name: 'A06', inputValue: 'C1' },
								            { boxLabel: '与同事或领导沟通不畅',  name: 'A06', inputValue: 'D1' },
								            { boxLabel: '工作效果难以控制',  name: 'A06', inputValue: 'E1' },
											{ boxLabel: '工作内容单一枯燥',  name: 'A06', inputValue: 'F1' },
											{ boxLabel: '工作环境条件差',  name: 'A06', inputValue: 'G1' },
											{ boxLabel: '其他',  name: 'A06', inputValue: 'H1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '7 您认为目前的工作？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:1200,
					                 items:[{ boxLabel: '很适合，有信心有能力做好', name: 'A07', inputValue: 'A4' },
								            { boxLabel: '是我喜欢的工作，但我能力有所欠缺',  name: 'A07', inputValue: 'B3'},
								            { boxLabel: '不是我理想的工作，但我能做好',  name: 'A07', inputValue: 'C2'},
								            { boxLabel: '不太适合，希望换一个岗位',  name: 'A07', inputValue: 'D1'}]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '8 是否出现有多个领导向您分配任务的情况?',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A08', inputValue: 'A1' },
								            { boxLabel: '有时',  name: 'A08', inputValue: 'B2' },
								            { boxLabel: '极少', name: 'A08', inputValue: 'C3' },
								            { boxLabel: '完全没有', name: 'A08', inputValue: 'D4' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '9 您一般通过何种方式向上级汇报工作情况？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '定期书面报告', name: 'A09', inputValue: 'A5' },
								            { boxLabel: '定期口头汇报',  name: 'A09', inputValue: 'B4' },
								            { boxLabel: '不定期书面报告', name: 'A09', inputValue: 'C3' },
								            { boxLabel: '随意口头汇报', name: 'A09', inputValue: 'D2' },
								            { boxLabel: '从不汇报', name: 'A09', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '10 您的上级司法会主动与您沟通，了解您工作中的困难和思想状况？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A10', inputValue: 'A4' },
					                        { boxLabel: '有时',  name: 'A10', inputValue: 'B3' },
					                        { boxLabel: '极少', name: 'A10', inputValue: 'C2' },
					                        { boxLabel: '完全没有',  name: 'A10', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '11 直接上级司法对您的工作提出了明确的要求？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					        		 items:[{ boxLabel: '非常明确', name: 'A11', inputValue: 'A4' },
					                        { boxLabel: '比较明确',  name: 'A11', inputValue: 'B3' },
					                        { boxLabel: '不明确', name: 'A11', inputValue: 'C2' },
					                        { boxLabel: '很模糊',  name: 'A11', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '12 对上级领导的各项工作决策，您是否认同？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A12', inputValue: 'A4' },
								            { boxLabel: '经常',  name: 'A12', inputValue: 'B3' },
								            { boxLabel: '偶尔',  name: 'A12', inputValue: 'C2' },
								            { boxLabel: '从不',  name: 'A12', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '13 在与您相关的工作中，是否能充分行使建议权？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A13', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A13', inputValue: 'B3' },
								            { boxLabel: '极少',  name: 'A13', inputValue: 'C2' },
								            { boxLabel: '完全没有',  name: 'A13', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '14 如果对工作存在疑问，您将？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '找机会与直接上级交流', name: 'A14', inputValue: 'A4' },
								            { boxLabel: '与最亲密的同事私下交流',  name: 'A14', inputValue: 'B4' },
								            { boxLabel: '找比较熟的公司高层领导交流', name: 'A14', inputValue: 'C4' },
								            { boxLabel: '说也没用，发发牢骚', name: 'A14', inputValue: 'D1' },
								            { boxLabel: '其他', name: 'A14', inputValue: 'E1' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '15 您认为目前工作中最大的问题是？（可多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:1350,
					                 items:[{ boxLabel: '个人能力偏低，效率低', name: 'A15', inputValue: 'A1' },
								            { boxLabel: '公司对工作要求太高',  name: 'A15', inputValue: 'B1' },
								            { boxLabel: '分配工作不当，重复工作', name: 'A15', inputValue: 'C1' },
								            { boxLabel: '领导对个人关心不够',  name: 'A15', inputValue: 'D1' },
								            { boxLabel: '工作环境不好',  name: 'A15', inputValue: 'E1' },
								            { boxLabel: '收入太低',  name: 'A15', inputValue: 'F1' },
								            { boxLabel: '各种会议或其他干扰太多',  name: 'A15', inputValue: 'G1' },
								            { boxLabel: '工作量大，私人时间太少',  name: 'A15', inputValue: 'H1' }]
								},{
									 xtype: 'radiogroup',
			        		 		 fieldLabel : '16 工作中，遇到困难，上级领导是否会提供有力的支持与协助？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel:  '总是', name: 'A16', inputValue: 'A5' },
							                 { boxLabel: '经常', name: 'A16', inputValue: 'B4' },
							                 { boxLabel: '有时', name: 'A16', inputValue: 'C3' },
							                 { boxLabel: '很少', name: 'A16', inputValue: 'D2' },
			            					{ boxLabel: '从不汇报', name: 'A16', inputValue: 'E1' }]
						        },{
			       					 xtype: 'radiogroup',
			        				 fieldLabel : '17 工作中，上级领导是否对您进行过鼓励或表扬？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A17', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A17', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A17', inputValue: 'C2' },
								            { boxLabel: '完全没有', name: 'A17', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        			     fieldLabel : '18 生活中，上级领导是否对您给予额外的关心和帮助？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A18', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A18', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A18', inputValue: 'C2' },
								            { boxLabel: '不太重视', name: 'A18', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '19 您的工作需要其他部门协助时，相关部门的配合状况？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '很好', name: 'A19', inputValue: 'A4' },
							                 { boxLabel: '比较好', name: 'A19', inputValue: 'B3' },
							                 { boxLabel: '一般', name: 'A19', inputValue: 'C2' },
							                 { boxLabel: '非常差', name: 'A19', inputValue: 'D1' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '20 下列哪类情况在您部门比较多见？（多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:1300,
					                 items:[{ boxLabel: '时间观念差', name: 'A20', inputValue: 'A1' },
								            { boxLabel: '重形式不关注效率结果',  name: 'A20', inputValue: 'B1' },
								            { boxLabel: '领导承诺的多兑现的少', name: 'A20', inputValue: 'C1' },
								            { boxLabel: '职能部门服务差',  name: 'A20', inputValue: 'D1' },
								            { boxLabel: '不知道向谁汇报工作',  name: 'A20', inputValue: 'E1' },
								            { boxLabel: '领导交办任务后不管不问结果',  name: 'A20', inputValue: 'F1' },
								            { boxLabel: '其他',  name: 'A20', inputValue: 'G1' }]
								},{
									 xtype: 'radiogroup',
			        		 		 fieldLabel : '21 您觉得公司的组织管理和办事流程是否符合“合理、高效、方便”的描述？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常符合', name: 'A21', inputValue: 'A4' },
								            { boxLabel: '较符合',  name: 'A21', inputValue: 'B3' },
								            { boxLabel: '不大符合', name: 'A21', inputValue: 'C2' },
								            { boxLabel: '完全不符', name: 'A21', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '22 上级领导对您的管理方式符合以下哪项描述？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '极大鼓励你付出额外努力', name: 'A22', inputValue: 'A5' },
								            { boxLabel: '鼓励你付出额外努力',  name: 'A22', inputValue: 'B4' },
								            { boxLabel: '对你没什么影响', name: 'A22', inputValue: 'C3' },
								            { boxLabel: '阻碍你付出额外努力', name: 'A22', inputValue: 'D2' },
								            { boxLabel: '极大阻碍你付出额外努力', name: 'A22', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '23 您对所在的团队是否满意？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常满意', name: 'A23', inputValue: 'A5' },
								            { boxLabel: '满意',  name: 'A23', inputValue: 'B4' },
								            { boxLabel: '比较满意', name: 'A23', inputValue: 'C3' },
								            { boxLabel: '不满意', name: 'A23', inputValue: 'D2' },
								            { boxLabel: '非常不满意',  name: 'A23', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '24 您对公司文化和同事关系的状况是否满意？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常满意', name: 'A24', inputValue: 'A5' },
								            { boxLabel: '满意',  name: 'A24', inputValue: 'B4' },
								            { boxLabel: '比较满意', name: 'A24', inputValue: 'C3' },
								            { boxLabel: '不满意', name: 'A24', inputValue: 'D2' },
								            { boxLabel: '非常不满意',  name: 'A24', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '25 最近一个月，在工作方面您得到的指导帮助多吗？',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A25', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A25', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A25', inputValue: 'C2' },
								            { boxLabel: '完全没有',  name: 'A25', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        			 	 fieldLabel : '26 工作中，是否有人关心您的成长？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A26', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A26', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A26', inputValue: 'C2' },
								            { boxLabel: '完全没有',  name: 'A26', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '27 您是否有机会学到新东西？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '经常', name: 'A27', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A27', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A27', inputValue: 'C2' },
								            { boxLabel: '完全没有',  name: 'A27', inputValue: 'D1' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '28 您希望得到何种方式的培训来提升自己的工作能力？（多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:1200,
					                 items:[{ boxLabel: '增加理论知识或操作技能授课', name: 'A28', inputValue: 'A4' },
								            { boxLabel: '部门内工作岗位轮换',  name: 'A28', inputValue: 'B4' },
								            { boxLabel: '不同部门间调动', name: 'A28', inputValue: 'C4' },
								            { boxLabel: '开展学历进修',  name: 'A28', inputValue: 'D4' },
								            { boxLabel: '外派培训',  name: 'A28', inputValue: 'E4' },
								            { boxLabel: '其他',  name: 'A28', inputValue: 'F4' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '29 您是否了解公司的员工发展晋升计划？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常了解', name: 'A29', inputValue: 'A4' },
								            { boxLabel: '较了解',  name: 'A29', inputValue: 'B3' },
								            { boxLabel: '不大了解', name: 'A29', inputValue: 'C2' },
								            { boxLabel: '完全不知道', name: 'A29', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '30 您觉得这公司选拔和发展后备人才的过程中，是否人人都被公平对待？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '总是', name: 'A30', inputValue: 'A4' },
								            { boxLabel: '有时',  name: 'A30', inputValue: 'B3' },
								            { boxLabel: '极少', name: 'A30', inputValue: 'C2' },
								            { boxLabel: '完全没有', name: 'A30', inputValue: 'D1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '31 您觉得您的收入与您的工作付出是否相符？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常符合', name: 'A31', inputValue: 'A4' },
								            { boxLabel: '较符合',  name: 'A31', inputValue: 'B3' },
								            { boxLabel: '不大符合', name: 'A31', inputValue: 'C2' },
								            { boxLabel: '完全不符', name: 'A31', inputValue: 'D1' }]
								},{
					 				 xtype: 'radiogroup',
			        				 fieldLabel : '32 影响您对薪资满意度的原因是：',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:1200,
					                 items:[{ boxLabel: '没有体现出个人真正价值', name: 'A32', inputValue: 'A1' },
								            { boxLabel: '与同行相比没有竞争力，基数太低',  name: 'A32', inputValue: 'B1' },
								            { boxLabel: '上下级差距不合理，不公平', name: 'A32', inputValue: 'C1' },
								            { boxLabel: '同级间差距不合理，不公平', name: 'A32', inputValue: 'D1' },
								            { boxLabel: '没有体现多劳多得，干多干少一个样',  name: 'A32', inputValue: 'E1' }]
								},{
									 xtype: 'checkboxgroup',
			        				 fieldLabel : '33 您认为以下哪3种方式最能够更好地提高您的积极性和创造性？（多选）',
			         		 		 labelAlign:'top',
					        		 allowBlank : false,
					        		 width:1300,
					                 items:[{ boxLabel: '及时对工作给予评价和奖励', name: 'A33', inputValue: 'A1' },
								            { boxLabel: '提高工资收入',  name: 'A33', inputValue: 'B1' },
								            { boxLabel: '改善福利', name: 'A33', inputValue: 'C1' },
								            { boxLabel: '给予挑战性工作',  name: 'A33', inputValue: 'D1' },
								            { boxLabel: '给予更多培训机会',  name: 'A33', inputValue: 'E1' },
								            { boxLabel: '给予职位晋升',  name: 'A33', inputValue: 'F1' },
								            { boxLabel: '领导认可',  name: 'A33', inputValue: 'G1' },
								            { boxLabel: '其他',  name: 'A33', inputValue: 'H1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '34 您是否愿意向您的亲朋好友推荐本公司作为工作单位？',
			         				 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常愿意', name: 'A34', inputValue: 'A4' },
								            { boxLabel: '比较愿意',  name: 'A34', inputValue: 'B3' },
								            { boxLabel: '无所谓', name: 'A34', inputValue: 'C2' },
								            { boxLabel: '不愿意', name: 'A34', inputValue: 'D1' }]
								},{ 
									 xtype: 'radiogroup',
			        				 fieldLabel : '35 您对自己的工作状态和职业发展是否满意？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '非常满意', name: 'A35', inputValue: 'A5' },
								            { boxLabel: '满意',  name: 'A35', inputValue: 'B4' },
								            { boxLabel: '比较满意', name: 'A35', inputValue: 'C3' },
								            { boxLabel: '不满意', name: 'A35', inputValue: 'D2' },
								            { boxLabel: '非常不满意',  name: 'A35', inputValue: 'E1' }]
								},{
									 xtype: 'radiogroup',
			        				 fieldLabel : '36 您的职业倾向是？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '希望在目前这个方向一直干下去', name: 'A36', inputValue: 'A4' },
								            { boxLabel: '希望换一个更适合我的工作',  name: 'A36', inputValue: 'B3' },
								            { boxLabel: '根据环境变化可以调整工作', name: 'A36', inputValue: 'C2' },
								            { boxLabel: '没有想过', name: 'A36', inputValue: 'D1' }]
							   },{
									 xtype: 'radiogroup',
			        				 fieldLabel : '37 您对公司的整体满意度？',
			         		 		 labelAlign:'top',
					        		 defaultType: 'radio', 
					        		 allowBlank : false,
					        		 width:800,
					                 items:[{ boxLabel: '60%以下', name: 'A37', inputValue: 'A1' },
								            { boxLabel: '60-70%',  name: 'A37', inputValue: 'B2' },
								            { boxLabel: '70-80%', name: 'A37', inputValue: 'C3' },
								            { boxLabel: '80-90%', name: 'A37', inputValue: 'D4' },
								            { boxLabel: '90-100%',  name: 'A37', inputValue: 'E5' }]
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
						         fieldLabel:'2.1 在工作中您最满意的是什么？最不满意的是什么？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B22',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'2.2 您认为公司应该加强哪些方面的管理？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B23',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'2.3 如果您能为改善制度做一件事情，会是什么？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'B24',
        						 width:1300,
								 height:80,
								 labelSeparator: '', // 去掉laebl中的冒号
								 labelWidth: 420, 
						         fieldLabel:'2.4 您还有哪些意见和建议，请说明。'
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