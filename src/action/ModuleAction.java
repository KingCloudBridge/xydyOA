package action;

import java.io.File;
import java.io.IOException;
import java.net.URLDecoder;
import java.util.List;
import javax.servlet.ServletContext;
import org.apache.struts2.ServletActionContext;
import service.ModuleService;
import util.FileUtil;
import util.JacksonUtil;
import xtwh.XtModule;

import com.opensymphony.xwork2.ActionSupport;

/**
 * 模块管理
 * 
 * @author fangshaolei 2012,08,06
 * 
 */
public class ModuleAction extends ActionSupport
{
	
	private String	subSysId	= "xydy";
	private File	icon;
	private String	iconContentType;
	private String	iconFileName;
	private String	iconPath;
	private String	jsonString	= "";
	
	/**
	 * 获取列表
	 */
	public String list()
	{
		try
		{
			List<XtModule> roots = moduleService.getRootModules(subSysId, true, true);
			//roots.addAll(moduleService.getRootModules("xydy", true, true));
			XtModule root = new XtModule();
			root.setModule_desc(".");
			root.setChildren(roots);
			setJsonString(JacksonUtil.getJsonFromEntity(root, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/**
	 * 上传图标
	 * 
	 * @author fangshaolei 2013/03/27
	 */
	public String uploadIcon()
	{
		try
		{
			ServletContext context = ServletActionContext.getServletContext();
			
			// 删除临时图标
			FileUtil.deleteFile(new File(URLDecoder.decode(iconPath, "UTF-8")));
			
			// 保存图标
			String dir = "/icons/icons/";
			String fileName = iconFileName;
			File saveDir = FileUtil.getDirectory(context.getRealPath(dir));
			File iconFile = new File(saveDir + "/" + fileName);
			FileUtil.copy(icon, iconFile);
			
			String iconUrl = (dir + fileName).substring(1);
			jsonString = "{success: true, iconUrl: \"" + iconUrl + "\", iconPath: " + JacksonUtil.getJsonFromEntity(iconFile.toString(), null) + "}";
		} catch (IOException e)
		{
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	/**
	 * 保存模块
	 * 
	 * @author fangshaolei 2013/03/28
	 */
	public String save()
	{
		try
		{
			moduleService.save((XtModule) JacksonUtil.getEntityFromJson(jsonString, XtModule.class, null));
			jsonString = "{success:true}";
		} catch (Exception e)
		{
			e.printStackTrace();
			jsonString = "{success:false}";
		}
		return SUCCESS;
	}
	
	private static final long	serialVersionUID	= 1L;
	private ModuleService		moduleService;
	
	public void setModuleService(ModuleService moduleService)
	{
		this.moduleService = moduleService;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public String getSubSysId()
	{
		return subSysId;
	}
	
	public void setSubSysId(String subSysId)
	{
		this.subSysId = subSysId;
	}
	
	public File getIcon()
	{
		return icon;
	}
	
	public void setIcon(File icon)
	{
		this.icon = icon;
	}
	
	public String getIconContentType()
	{
		return iconContentType;
	}
	
	public void setIconContentType(String iconContentType)
	{
		this.iconContentType = iconContentType;
	}
	
	public String getIconFileName()
	{
		return iconFileName;
	}
	
	public void setIconFileName(String iconFileName)
	{
		this.iconFileName = iconFileName;
	}
	
	public String getIconPath()
	{
		return iconPath;
	}
	
	public void setIconPath(String iconPath)
	{
		this.iconPath = iconPath;
	}
	
}
