Ext.define('XYDYOA.view.financial.StatisForm', {
	extend: 'Ext.panel.Panel',
	alias: 'widget.statisform',
	refion: 'center',
	width:1350,
	height:500,
	autoScroll:true,
	initComponent: function() {
	  	this.items = [{
				  		xtype: 'form',
						items: [{
						        xtype: 'fieldset',
						        title : '1、您的年龄？',
						        items: [{xtype: 'radiogroup',
						        		 defaultType: 'radio', 
						        		 allowBlank : false,
						        		 width:400,
						                 items:[{ boxLabel: '25岁以下', name: 'one', inputValue: 'A0' },
						                        { boxLabel: '26-35岁',  name: 'one', inputValue: 'B0' },
						                        { boxLabel: '35岁以上', name: 'one', inputValue: 'C0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '2、您在公司的工作年限？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '未满1年', name: 'two', inputValue: 'A0' },
											            { boxLabel: '1-3年',   name: 'two', inputValue: 'B0' },
											            { boxLabel: '4-6年', name: 'two', inputValue: 'C0' },
											            { boxLabel: '6年以上', name: 'two', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '3、您认为公司的未来前景如何？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '会更好', name: 'three', inputValue: 'A5' },
											            { boxLabel: '和以前差不多',  name: 'three', inputValue: 'B4' },
											            { boxLabel: '会变差', name: 'three', inputValue: 'C1' },
											            { boxLabel: '说不清楚', name: 'three', inputValue: 'D2' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '4、您认为公司目前明显的竞争优势是什么？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '人才优势', name: 'four', inputValue: 'A5' },
											            { boxLabel: '管理优势',  name: 'four', inputValue: 'B5' },
											            { boxLabel: '文化优势', name: 'four', inputValue: 'C5' },
											            { boxLabel: '成本优势', name: 'four', inputValue: 'D5' },
											            { boxLabel: '没有优势', name: 'four', inputValue: 'E0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '5、您认为目前制约公司发展的主要因素是：',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:600,
								                 items:[{ boxLabel: '缺乏大批骨干人才', name: 'five', inputValue: 'A0' },
											            { boxLabel: '未来预期不明确',  name: 'five', inputValue: 'B0' },
											            { boxLabel: '长远目标不明确', name: 'five', inputValue: 'C0' },
											            { boxLabel: '高层领导力不够', name: 'five', inputValue: 'D0' },
											            { boxLabel: '其他', name: 'five', inputValue: 'E0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '6、您认为现在的工作时间安排及考勤制度是否合理？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '合理', name: 'six', inputValue: 'A5' },
											            { boxLabel: '较合理',  name: 'six', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'six', inputValue: 'C3' },
											            { boxLabel: '较不合理', name: 'six', inputValue: 'D2' },
											            { boxLabel: '很不合理', name: 'six', inputValue: 'E1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '7、您入职后是否接受过培训？满意或有用吗？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '有，满意', name: 'seven', inputValue: 'A5' },
											            { boxLabel: '有，不满意',  name: 'seven', inputValue: 'B4' },
											            { boxLabel: '有，无用', name: 'seven', inputValue: 'C3' },
											            { boxLabel: '没有', name: 'seven', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '8、您对所得的薪资如何？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:600,
								                 items:[{ boxLabel: '相对其他公司很高', name: 'eight', inputValue: 'A5' },
											            { boxLabel: '相对其他公司较高',  name: 'eight', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'eight', inputValue: 'C3' },
											            { boxLabel: '相对其他公司较低', name: 'eight', inputValue: 'D2' },
											            { boxLabel: '相对其他公司很低', name: 'eight', inputValue: 'E1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '9、公司的加薪情况您是否满意？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '满意', name: 'nine', inputValue: 'A5' },
											            { boxLabel: '较满意',  name: 'nine', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'nine', inputValue: 'C3' },
											            { boxLabel: '较不满意', name: 'nine', inputValue: 'D2' },
											            { boxLabel: '很不满意', name: 'nine', inputValue: 'E1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '10、您对公司有认同感或归属感吗？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '有', name: 'ten', inputValue: 'A5' },
											            { boxLabel: '基本有',  name: 'ten', inputValue: 'B4' },
											            { boxLabel: '不确定', name: 'ten', inputValue: 'C3' },
											            { boxLabel: '没有', name: 'ten', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '11、您觉得公司的工作环境如何？（办公室绿化、通风、空调等）',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '很好', name: 'eleven ', inputValue: 'A5' },
											            { boxLabel: '较好',  name: 'eleven ', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'eleven ', inputValue: 'C3' },
											            { boxLabel: '较差', name: 'eleven ', inputValue: 'D2' },
											            { boxLabel: '很差', name: 'eleven ', inputValue: 'E0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '12、您觉得公司在卫生与安全方面成效如何？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '很好', name: 'twelve', inputValue: 'A5' },
											            { boxLabel: '较满意',  name: 'twelve', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'twelve', inputValue: 'C3' },
											            { boxLabel: '较不满意', name: 'twelve', inputValue: 'D2' },
											            { boxLabel: '很不满意', name: 'twelve', inputValue: 'E0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '13、你认为公司目前的福利政策是否完善，若不完善，还需进行哪方面的改善？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '完善', name: 'thirteen', inputValue: 'A5' },
											            { boxLabel: '不完善',  name: 'thirteen', inputValue: 'B0' },
											            { boxLabel: '改善', name: 'thirteen', inputValue: 'C1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '14、您对公司的规章制度了解程度如何？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '很了解', name: 'fourteen', inputValue: 'A5' },
											            { boxLabel: '基本了解',  name: 'fourteen', inputValue: 'B4' },
											            { boxLabel: '不太了解', name: 'fourteen', inputValue: 'C3' },
											            { boxLabel: '完全不了解', name: 'fourteen', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '15、您认为公司的管理制度是否能够严格执行？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '是', name: 'fifteen', inputValue: 'A5' },
											            { boxLabel: '基本上是',  name: 'fifteen', inputValue: 'B4' },
											            { boxLabel: '不是', name: 'fifteen', inputValue: 'C1' },
											            { boxLabel: '不了解', name: 'fifteen', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '16、您对自己的工作职责是否明确？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '是', name: 'sixteen', inputValue: 'A5' },
						            					{ boxLabel: '不是', name: 'sixteen', inputValue: 'B0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '17、您对您目前的工作量的看法是？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '非常多', name: 'seveteen', inputValue: 'A2' },
											            { boxLabel: '很多',  name: 'seveteen', inputValue: 'B3' },
											            { boxLabel: '刚好', name: 'seveteen', inputValue: 'C5' },
											            { boxLabel: '太少', name: 'seveteen', inputValue: 'D2' },
											            { boxLabel: '可协调', name: 'seveteen', inputValue: 'E4' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '18、您认为工作的挑战性如何？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '很有挑战性', name: 'eighteen', inputValue: 'A5' },
											            { boxLabel: '较有挑战性',  name: 'eighteen', inputValue: 'B4' },
											            { boxLabel: '一般', name: 'eighteen', inputValue: 'C3' },
											            { boxLabel: '没有挑战性', name: 'eighteen', inputValue: 'D1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '19、您认为是否有必要对公司的中层经理进行管理知识培训？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '有必要', name: 'nineteen', inputValue: 'A0' },
											            { boxLabel: '没必要', name: 'nineteen', inputValue: 'B0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '20、除了薪酬外，您最看重？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:600,
								                 items:[{ boxLabel: '提高自己能力的机会', name: 'twenty', inputValue: 'A0' },
											            { boxLabel: '良好的工作环境',  name: 'twenty', inputValue: 'B0' },
											            { boxLabel: '和谐的人际关系', name: 'twenty', inputValue: 'C0' },
											            { boxLabel: '工作的成就感', name: 'twenty', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '21、您认为自己在工作上是否得到了充分发挥？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:800,
								                 items:[{ boxLabel: '已尽我所能', name: 'twenty_one', inputValue: 'A5' },
											            { boxLabel: '未完全发挥',  name: 'twenty_one', inputValue: 'B4' },
											            { boxLabel: '没感觉', name: 'twenty_one', inputValue: 'C3' },
											            { boxLabel: '我的能力有所埋没', name: 'twenty_one', inputValue: 'D2' },
											            { boxLabel: '完全没有给我施展的机会', name: 'twenty_one', inputValue: 'E0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '22、您认为在公司工作有没有发展前途？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '有', name: 'twenty_two', inputValue: 'A5' },
											            { boxLabel: '说不清',  name: 'twenty_two', inputValue: 'B3' },
											            { boxLabel: '没有', name: 'twenty_two', inputValue: 'C0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '23、您认为目前最大的问题是？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:800,
								                 items:[{ boxLabel: '没有提高自己能力的机会', name: 'twenty_three', inputValue: 'A0' },
											            { boxLabel: '工作环境差',  name: 'twenty_three', inputValue: 'B0' },
											            { boxLabel: '人际关系不好', name: 'twenty_three', inputValue: 'C0' },
											            { boxLabel: '工作没有成就感',  name: 'twenty_three', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '24、您认为您的奉献？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:600,
								                 items:[{ boxLabel: '在公司深受重视', name: 'twenty_four', inputValue: 'A5' },
											            { boxLabel: '较受公司重视',  name: 'twenty_four', inputValue: 'B4' },
											            { boxLabel: '既不重视也不轻视', name: 'twenty_four', inputValue: 'C3' },
											            { boxLabel: '受到轻视',  name: 'twenty_four', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '25、您认为目前的工作？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:1000,
								                 items:[{ boxLabel: '很合适，有信心有能力做好', name: 'twenty_five', inputValue: 'A5' },
											            { boxLabel: '是我喜欢的工作但自己的能力有所欠缺',  name: 'twenty_five', inputValue: 'B4' },
											            { boxLabel: '不是我理想的工作但我能够做好', name: 'twenty_five', inputValue: 'C3' },
											            { boxLabel: '不合适，希望换个岗位',  name: 'twenty_five', inputValue: 'D1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '26、您的职业倾向？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:800,
								                 items:[{ boxLabel: '希望在目前这个方向一直做下去', name: 'twenty_six', inputValue: 'A5' },
											            { boxLabel: '希望换个方向',  name: 'twenty_six', inputValue: 'B4' },
											            { boxLabel: '没想过', name: 'twenty_six', inputValue: 'C3' },
											            { boxLabel: '根据环境变化可以变化',  name: 'twenty_six', inputValue: 'D4' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '27、您在工作中遇到困难，上级领导和同事能够提供有利的支持和协助吗？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '总是', name: 'twenty_seven', inputValue: 'A5' },
											            { boxLabel: '有时',  name: 'twenty_seven', inputValue: 'B4' },
											            { boxLabel: '很少', name: 'twenty_seven', inputValue: 'C3' },
											            { boxLabel: '从不',  name: 'twenty_seven', inputValue: 'D0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '28、您是否有机会向上级领导畅谈你的感受与看法？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '总是', name: 'twenty_eight', inputValue: 'A5' },
											            { boxLabel: '经常',  name: 'twenty_eight', inputValue: 'B4' },
											            { boxLabel: '偶尔', name: 'twenty_eight', inputValue: 'C3' },
											            { boxLabel: '极少',  name: 'twenty_eight', inputValue: 'D1' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '29、你对哪层领导寄予希望？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '直接上级', name: 'twenty_nine', inputValue: 'A0' },
											            { boxLabel: '部门经理',  name: 'twenty_nine', inputValue: 'B0' },
											            { boxLabel: '总经理', name: 'twenty_nine', inputValue: 'C0' }]}
						            ]
							  },{
						        xtype: 'fieldset',
						        title: '30、您认为公司提供的整体环境有利于留住优秀人才吗？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '非常赞同', name: 'thirty', inputValue: 'A5' },
											            { boxLabel: '同意',  name: 'thirty', inputValue: 'B4' },
											            { boxLabel: '还行', name: 'thirty', inputValue: 'C3' },
											            { boxLabel: '不同意',  name: 'thirty', inputValue: 'D0' }]}
						            ]
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
				            	 stripCharsRe : /(\\,)/g,
        						 name : 'thirty_one',
        						 width:1350,
								 height:80,
						         fieldLabel:'31、与您之前任职的其他公司相比，总体来说，您如何评价XYDY'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'thirty_two',
        						 width:1350,
								 height:80,
						         fieldLabel:'32、您认为目前公司存在哪些问题？其中最迫切需要解决的三件事情是什么？'
							  },{
				            	 xtype:'textarea',
				            	 allowBlank : false,
        						 name : 'thirty_three',
        						 width:1350,
								 height:80,
						         fieldLabel:'33、对公司管理人员，您最想对他们个人说点什么？（包括建议、期望、批评甚至怒吼等）'
							  },{
						        xtype: 'fieldset',
						        title: '34、您是否考虑过辞职？',
						        items: [{xtype: 'radiogroup',
								        		 defaultType: 'radio', 
								        		 allowBlank : false,
								        		 width:400,
								                 items:[{ boxLabel: '没有', name: 'thirty_four', inputValue: 'A5' },
											            { boxLabel: '有时考虑过',  name: 'thirty_four', inputValue: 'B3' },
											            { boxLabel: '经常考虑辞职', name: 'thirty_four', inputValue: 'C0' }]}
						            ]
							  }]
	  				}],
	  	this.buttons = [
			'->',
			{
			xtype: 'button',
			iconCls:"save",
			text: '<p style="font-size:30px;">提交</p>',
			action: 'save'
			}
        ];		
	  	this.callParent(arguments);
  	}
})