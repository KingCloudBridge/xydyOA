Ext
		.define(
				'XYDYOA.controller.xydy_0302',
				{
					extend : 'Ext.app.Controller',
					views : [ 'market.QueryMarketAgencyAuthList',
							'market.EditMarketAgencyAuth',
							'market.MarketImageWindow' ],
					stores : [ 'MarketAgencyAuth' ],
					models : [ 'MarketAgencyAuth' ],
					requires : [ 'XYDYOA.store.EmployeeData' ],
					refs : [ {
						ref : "queryMarketAgencyAuthList",
						selector : "querymarketagencyauthlist"
					}, {
						ref : "marketImageWindow",
						selector : "marketimagewindow"
					} ],
					init : function(currModulePage) {
						var me = this;
						currModulePage.add(Ext
								.widget('querymarketagencyauthlist'));

						me.imgwin = Ext.widget('marketimagewindow');

						me.getQueryMarketAgencyAuthList().down(
								'button[action=refresh]').on('click',
								me.refresh, me);
						me.getQueryMarketAgencyAuthList().down(
								'button[action=showAuthAttachment]').on(
								'click', me.showAuthAttachment, me);
						me.getQueryMarketAgencyAuthList().down(
								'button[action=query]').on('click', me.query,
								me);
						me.getQueryMarketAgencyAuthList().down(
								'button[action=reset]').on('click', me.reset,
								me);

						me.imgwin.on('close', me.imgwinClosing, me);

						this.control( {});
						me
								.getMarketAgencyAuthStore()
								.on(
										'beforeload',
										function(store, options) {
											agency_code = me
													.getQueryMarketAgencyAuthList()
													.down(
															'selector[name=agency_name]').hiddenEl
													.getValue();
											prj_code = me
													.getQueryMarketAgencyAuthList()
													.down(
															'selector[name=prj_name]').hiddenEl
													.getValue();
											sign_bdate = me
													.getQueryMarketAgencyAuthList()
													.down(
															'datefield[name=sign_bdate]')
													.getRawValue();
											sign_edate = me
													.getQueryMarketAgencyAuthList()
													.down(
															'datefield[name=sign_edate]')
													.getRawValue();
											var new_params = {
												agency_code : agency_code,
												prj_code : prj_code,
												sign_bdate : sign_bdate,
												sign_edate : sign_edate
											};
											Ext.apply(store.proxy.extraParams,
													new_params);
										});
					},
					refresh : function(button) {
						var me = this;
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=agency_name]').setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=prj_name]').setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=agency_name]').hiddenEl
								.setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=prj_name]').hiddenEl
								.setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'datefield[name=sign_bdate]').setRawValue('');
						me.getQueryMarketAgencyAuthList().down(
								'datefield[name=sign_edate]').setRawValue('');
						me.getMarketAgencyAuthStore().load();
					},
					showAuthAttachment : function(button) {
						var me = this;
						var record = me.getQueryMarketAgencyAuthList()
								.getSelectionModel().getLastSelected();
						if (Ext.isEmpty(record)) {
							Ext.Msg.alert('提示', '请选择要查看的数据！');
							return;
						}
						var requestConfig = {
							url : 'market/downloadAgencyAuthImgAction.action',
							params : {
								agency_code : record.get('agency_code'),
								prj_code : record.get('prj_code')
							},
							method : 'POST',
							callback : function(options, success, response) {
								if (success == true) {
									if (response.responseText.trim() != "") {
										var res = Ext.JSON
												.decode(response.responseText
														.trim());
										me.imgwin.down('image').setSrc(res.url);
										me.imgwin.show();
									} else
										Ext.Msg.alert('提示', '没有保存图片！');
								}
								if (success == false) {
									Ext.Msg.alert('提示', '图片查询出错！');
								}
							}
						}
						Ext.Ajax.request(requestConfig);
					},
					imgwinClosing : function() {
						var me = this;
						var image = me.getMarketImageWindow().down('image');
						var requestConfig = {
							url : 'market/deleteTempImgAction.action',
							params : {
								codes : image.src
							},
							method : 'POST',
							callback : function(options, success, response) {
								if (success == true) {
								}
								if (success == false) {
								}
							}
						}
						Ext.Ajax.request(requestConfig);
					},
					query : function(button) {

						var me = this;
						me.getMarketAgencyAuthStore().currentPage = 1;
						me.getMarketAgencyAuthStore().load();
					},
					reset : function(button) {
						var me = this;

						me.getQueryMarketAgencyAuthList().down(
								'selector[name=agency_name]').setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=prj_name]').setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=agency_name]').hiddenEl
								.setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'selector[name=prj_name]').hiddenEl
								.setValue('');
						me.getQueryMarketAgencyAuthList().down(
								'datefield[name=sign_bdate]').setRawValue('');
						me.getQueryMarketAgencyAuthList().down(
								'datefield[name=sign_edate]').setRawValue('');
					}
				});