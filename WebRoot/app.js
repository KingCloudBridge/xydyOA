Ext.application({
			requires : ['Ext.container.Viewport'],
			name : 'XYDYOA',
			appFolder : 'app',
			controllers : ["MainController"],
			launch : function() {
				var win = Ext.create('XYDYOA.view.LoginWin');
    			win.show();
			}
		});