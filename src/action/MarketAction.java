package action;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Random;
import java.util.List;
import javax.servlet.ServletContext;
import org.apache.struts2.ServletActionContext;
import market.*;
import service.MarketService;
import util.FileUtil;
import util.JacksonUtil;
import util.PageBean;
import com.opensymphony.xwork2.ActionSupport;
import dao.CommonDao;
import dictinfo.DeptEmployee;

/**
 * 市场管理Action
 */
public class MarketAction extends ActionSupport
{
	private static final long serialVersionUID = 1L;
	private String jsonString;
	private int limit;
	private int start;
	private MarketService marketService;
	private CommonDao commonDao;
	public void setMarketService(MarketService marketService)
	{
	    this.marketService = marketService;
	}
	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}
	public String getJsonString()
	{
		return jsonString;
	}
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	public int getLimit()
	{
		return limit;
	}
	public void setLimit(int limit)
	{
		this.limit = limit;
	}
	public int getStart()
	{
		return start;
	}
	public void setStart(int start)
	{
		this.start = start;
	}
	
	/**
	 * 标书编写 / 项目进度明细(附件、费用)
	 * 
	 * @author Pumbaa
	 * @2015-6-10 11:30:03
	 */
	private ProjectBid projectbid;
	private ProjectRecord projectrecord;
	private ProjectRecordAttachment projectrecordattachment;
	private ProjectRecordCharge projectrecordcharge;
	private String code;
	private String id;
	private String attr;
	private String fromdate;
	private String thrudate;
	private File attachment;
	
	/**
	 * 获取列表
	 */
	public String getDeptEmployeeList()
	{
		try
		{
			List<DeptEmployee> roots = marketService.getDeptEmployee();
			DeptEmployee root = new DeptEmployee();
			root.setName(".");
			root.setChildren(roots);
			setJsonString(JacksonUtil.getJsonFromEntity(root, null));
			System.out.println(jsonString);
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 获取标书信息列表(分页+条件)
	@SuppressWarnings("unchecked")
	public String getProjectBidPage()
	{
		PageBean bean = marketService.getProjectBidPage(limit, start, code, fromdate, thrudate);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}

	// 保存标书信息
	public String saveProjectBid()
	{
		projectbid = (ProjectBid) JacksonUtil.getEntityFromJson(jsonString,ProjectBid.class, "yyyy-MM-dd");

		if(this.attachment!=null)
		{
			try
			{
				InputStream is = new FileInputStream(attachment);
				byte[] b = new byte[is.available()];
				is.read(b);
				is.close();
	
				projectbid.setHit_notify_attachment(b);
				projectbid.setFile_name(projectbid.getFile_name().substring(projectbid.getFile_name().lastIndexOf('\\')+1));
	
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		marketService.saveProjectBid(projectbid);
		setJsonString("{success:true}");
		return SUCCESS;
	}

	// 修改标书信息
	public String updateProjectBid()
	{
		projectbid = (ProjectBid) JacksonUtil.getEntityFromJson(jsonString,ProjectBid.class, "yyyy-MM-dd");
		
		if(this.attachment!=null)
		{
			try
			{
				InputStream is = new FileInputStream(attachment);
				byte[] b = new byte[is.available()];
				is.read(b);
				is.close();
	
				projectbid.setHit_notify_attachment(b);
				projectbid.setFile_name(projectbid.getFile_name().substring(projectbid.getFile_name().lastIndexOf('\\')+1));
	
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		else
		{
			ProjectBid tempProjectBid=marketService.getProjectBidById(projectbid.getSerial_no());
			projectbid.setHit_notify_attachment(tempProjectBid.getHit_notify_attachment());
			projectbid.setFile_name(projectbid.getFile_name());
		}
		marketService.updateProjectBid(projectbid);
		setJsonString("{success:true}");
		
		return SUCCESS;
	}

	// 删除标书信息
	public String delProjectBid()
	{
		projectbid = (ProjectBid) JacksonUtil.getEntityFromJson(jsonString,ProjectBid.class, "yyyy-MM-dd");
		
		marketService.delProjectBid(projectbid);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	//下载标书附件
	public InputStream getDownloadProjectBidAttachment() throws Exception
	{
		ProjectBid pb = marketService.getProjectBidById(code);
		String fname=pb.getFile_name();
		this.setCode(new String(fname.getBytes("GBK"),"ISO-8859-1"));
		return new ByteArrayInputStream(pb.getHit_notify_attachment()); 
	}
	
	// 获取项目进度明细列表(分页+条件)
	@SuppressWarnings("unchecked")
	public String getProjectRecordPage()
	{
		PageBean bean = marketService.getProjectRecordPage(limit, start, code);
		String json = JacksonUtil.getJsonFromEntity(bean, "yyyy-MM-dd HH:mm:ss");
		this.setJsonString(json);
		return SUCCESS;
	}

	// 保存项目进度明细
	public String saveProjectRecord()
	{
		projectrecord = (ProjectRecord) JacksonUtil.getEntityFromJson(jsonString,ProjectRecord.class, "yyyy-MM-dd HH:mm:ss");

		projectrecord.setRecord_id(commonDao.getNewId("max_record_id"));
		
		marketService.saveProjectRecord(projectrecord);
		setJsonString("{success:true}");
		return SUCCESS;
	}

	// 修改项目进度明细
	public String updateProjectRecord()
	{
		projectrecord = (ProjectRecord) JacksonUtil.getEntityFromJson(jsonString,ProjectRecord.class, "yyyy-MM-dd HH:mm:ss");
		
		marketService.updateProjectRecord(projectrecord);
		setJsonString("{success:true}");
		
		return SUCCESS;
	}

	// 删除项目进度明细
	public String delProjectRecord()
	{
		projectrecord = (ProjectRecord) JacksonUtil.getEntityFromJson(jsonString,ProjectRecord.class, "yyyy-MM-dd HH:mm:ss");
		
		projectrecord.setStatus("0");
		
		marketService.updateProjectRecord(projectrecord);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	//获得项目进度明细附件列表
	public String getProjectRecordAttachmentList()
	{
		if(code!=null&&!code.equals(""))
		{
			List<ProjectRecordAttachment> projectrecordattachmentlist = marketService.getProjectRecordAttachmentListByCode(code);
			String json = JacksonUtil.getJsonFromEntity(projectrecordattachmentlist, null);
			this.setJsonString(json);
		}
		else
			this.setJsonString("{success:true}");

		return SUCCESS;
	}
	
	//添加项目进度明细附件
	public String saveProjectRecordAttachment()
	{
		projectrecordattachment = (ProjectRecordAttachment) JacksonUtil.getEntityFromJson(jsonString,ProjectRecordAttachment.class, "yyyy-MM-dd");
		projectrecordattachment.setAttach_id(commonDao.getMaxSubId("attach_id", "dbo.project_record_attachment", "record_id", projectrecordattachment.getRecord_id()+""));
		String filename=projectrecordattachment.getFile_name();
		projectrecordattachment.setFile_name(filename.substring(filename.lastIndexOf('\\')+1, filename.lastIndexOf('.')));
		projectrecordattachment.setFile_type((filename.substring(filename.lastIndexOf('.')+1)).toLowerCase());
		try
		{
			InputStream is = new FileInputStream(attachment);
			byte[] b = new byte[is.available()];
			is.read(b);
			is.close();

			projectrecordattachment.setFile_content(b);

		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		marketService.saveProjectRecordAttachment(projectrecordattachment);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	//删除项目进度明细附件
	public String delProjectRecordAttachment()
	{
		projectrecordattachment = (ProjectRecordAttachment) JacksonUtil.getEntityFromJson(jsonString,ProjectRecordAttachment.class, "yyyy-MM-dd");
		
		marketService.delProjectRecordAttachment(projectrecordattachment);
		setJsonString("{success:true}");
		
		return SUCCESS;
	}
	
	//下载项目进度明细附件
	public InputStream getDownloadProjectRecordAttachment() throws Exception
	{
		ProjectRecordAttachment pra = marketService.getProjectRecordAttachmentByIds(code, id);
		String fname=pra.getFile_name()+"."+pra.getFile_type();
		this.setCode(new String(fname.getBytes("GBK"),"ISO-8859-1"));
		return new ByteArrayInputStream(pra.getFile_content()); 
	}
	
	//获得项目进度明细费用列表
	public String getProjectRecordChargeList()
	{
		if(code!=null&&!code.equals(""))
		{
			List<ProjectRecordCharge> projectrecordchargelist = marketService.getProjectRecordChargeListByCode(code);
			String json = JacksonUtil.getJsonFromEntity(projectrecordchargelist, null);
			this.setJsonString(json);
		}
		else
			this.setJsonString("{success:true}");

		return SUCCESS;
	}
	
	//添加项目进度明细费用
	public String saveProjectRecordCharge()
	{
		projectrecordcharge = (ProjectRecordCharge) JacksonUtil.getEntityFromJson(jsonString,ProjectRecordCharge.class, "yyyy-MM-dd");
		projectrecordcharge.setCharge_id(commonDao.getMaxSubId("charge_id", "dbo.project_record_charge", "record_id", projectrecordcharge.getRecord_id()+""));

		marketService.saveProjectRecordCharge(projectrecordcharge);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	//删除项目进度明细费用
	public String  delProjectRecordCharge()
	{
		projectrecordcharge = (ProjectRecordCharge) JacksonUtil.getEntityFromJson(jsonString,ProjectRecordCharge.class, "yyyy-MM-dd");

		marketService.delProjectRecordCharge(projectrecordcharge);
		setJsonString("{success:true}");
		
		return SUCCESS;
	}
	
	public ProjectBid getProjectbid()
	{
		return projectbid;
	}
	public void setProjectbid(ProjectBid projectbid)
	{
		this.projectbid = projectbid;
	}
	public ProjectRecord getProjectrecord()
	{
		return projectrecord;
	}
	public void setProjectrecord(ProjectRecord projectrecord)
	{
		this.projectrecord = projectrecord;
	}
	public ProjectRecordAttachment getProjectrecordattachment()
	{
		return projectrecordattachment;
	}
	public void setProjectrecordattachment(
			ProjectRecordAttachment projectrecordattachment)
	{
		this.projectrecordattachment = projectrecordattachment;
	}
	public ProjectRecordCharge getProjectrecordcharge()
	{
		return projectrecordcharge;
	}
	public void setProjectrecordcharge(ProjectRecordCharge projectrecordcharge)
	{
		this.projectrecordcharge = projectrecordcharge;
	}
	public String getCode()
	{
		return code;
	}
	public void setCode(String code)
	{
		this.code = code;
	}
	public String getId()
	{
		return id;
	}
	public void setId(String id)
	{
		this.id = id;
	}
	public String getAttr()
	{
		return attr;
	}
	public void setAttr(String attr)
	{
		this.attr = attr;
	}
	public String getFromdate()
	{
		return fromdate;
	}
	public void setFromdate(String fromdate)
	{
		this.fromdate = fromdate;
	}
	public String getThrudate()
	{
		return thrudate;
	}
	public void setThrudate(String thrudate)
	{
		this.thrudate = thrudate;
	}
	public File getAttachment()
	{
		return attachment;
	}
	public void setAttachment(File attachment)
	{
		this.attachment = attachment;
	}
	/**
	 * Pumbaa END
	 */
	
	
	
	
	
	
	
	    /**
	     * 代理协议字典 Bridge
	     */
	    private AgencyAuth aa;
	    private String agency_code;
	    private String prj_code;
	    private String sign_bdate;
	    private String sign_edate;
	    private File auth_img;
	    private String codes;

	    // 获取代理授权列表
	    @SuppressWarnings("unchecked")
	    public String getAgencyAuthInfo()
	    {
		PageBean bean = marketService.getAgencyAuthList(limit, start,
			agency_code, prj_code, sign_bdate, sign_edate);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	    }

	    // 添加代理授权信息
	    public String saveAgencyAuth()
	    {
		boolean flag = false;
		aa = (AgencyAuth) JacksonUtil.getEntityFromJson(jsonString,
			AgencyAuth.class, "yyyy-MM-dd hh:mm:ss");
		aa.setSign_date(new Timestamp(new Date().getTime()));
		if (this.auth_img != null)
		{

		    try
		    {
			InputStream in = new FileInputStream(auth_img);
			byte[] photo = new byte[in.available()];
			in.read(photo);
			in.close();

			aa.setAuth_img(photo);

		    } catch (Exception e)
		    {
			setJsonString("{failure:true}");
			e.printStackTrace();
		    }
		}
		flag = marketService.saveAgencyAuth(aa);
		if (flag)
		{
		    this.setJsonString("{success:true}");
		} else
		{
		    this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	    }

	    // 更新代理授权信息
	    public String updateAgencyAuth()
	    {
		aa = (AgencyAuth) JacksonUtil.getEntityFromJson(jsonString,
			AgencyAuth.class, "yyyy-MM-dd hh:mm:ss");

		if (this.auth_img != null)
		{

		    try
		    {
			InputStream in = new FileInputStream(auth_img);
			byte[] photo = new byte[in.available()];
			in.read(photo);
			in.close();

			aa.setAuth_img(photo);

		    } catch (Exception e)
		    {
			setJsonString("{failure:true}");
			e.printStackTrace();
		    }
		} else
		{
		    AgencyAuth tempAgencyAuth = marketService.downloadAgencyAuthImg(
			    agency_code, prj_code);
		    aa.setAuth_img(tempAgencyAuth.getAuth_img());
		}
		marketService.updateAgencyAuth(aa);
		setJsonString("{success:true}");
		return SUCCESS;
		/*
		 * aa = (AgencyAuth) JacksonUtil.getEntityFromJson(jsonString,
		 * AgencyAuth.class, "yyyy-MM-dd hh:mm:ss"); try {
		 * marketService.updateAgencyAuth(aa); setJsonString("{success:true}");
		 * } catch (Exception e) { setJsonString("{failure:true}");
		 * e.printStackTrace(); } return SUCCESS;
		 */

	    }

	    // 删除代理授权信息
	    public String delAgencyAuth()
	    {
		boolean flag = false;
		flag = marketService.deleteAgencyAuth(agency_code, prj_code);
		if (flag)
		{
		    this.setJsonString("{success:true}");
		} else
		{
		    this.setJsonString("{success:false}");
		}

		return SUCCESS;
	    }

	    /**
		 * 检查用户是否可用
		 */
		public String checkProjectname()
		{
			try
			{
				if (marketService.checkProjectname(agency_code, prj_code))
				{
					setJsonString("true");
				}else{
					setJsonString("false");
				}
			} catch (Exception e)
			{
				e.printStackTrace();
				setJsonString("{success:false}");
			}
			return SUCCESS;
		}
	    
	    // 载入图片
	    public String downloadAgencyAuthImg()
	    {
		AgencyAuth aa = marketService.downloadAgencyAuthImg(agency_code,
			prj_code);

		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload/tempAttachments/";
		String fileName = new SimpleDateFormat("yyyyMMddhhmmss")
			.format(new Date())
			+ "_" + new Random().nextInt(1000) + ".jpg";
		try
		{
		    String imgPath = context.getRealPath(dir + fileName);
		    if (aa.getAuth_img() != null)
		    {
			FileOutputStream out = new FileOutputStream(new File(imgPath));
			out.write(aa.getAuth_img());
			out.close();

			setJsonString("{\"url\":\"" + dir + fileName
				+ "\",\"type\":\"jpg\"}");
		    } else
			setJsonString("");
		} catch (Exception e)
		{
		    e.printStackTrace();
		}
		return SUCCESS;
	    }

	    // 删除临时图片
	    public String deleteTempImg()
	    {
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload/tempAttachments/";
		String path = context.getRealPath(dir);
		String filename = codes.substring(codes.lastIndexOf('/'));
		FileUtil.deleteFile(new File(path + filename));
		return SUCCESS;
	    }

	    public AgencyAuth getAa()
	    {
	        return aa;
	    }
	    
	    public void setAa(AgencyAuth aa)
	    {
	        this.aa = aa;
	    }
	    
	    public String getAgency_code()
	    {
		return agency_code;
	    }

	    public void setAgency_code(String agencyCode)
	    {
		agency_code = agencyCode;
	    }

	    public String getPrj_code()
	    {
		return prj_code;
	    }

	    public void setPrj_code(String prjCode)
	    {
		prj_code = prjCode;
	    }

	    public String getSign_bdate()
	    {
		return sign_bdate;
	    }

	    public void setSign_bdate(String signBdate)
	    {
		sign_bdate = signBdate;
	    }

	    public String getSign_edate()
	    {
		return sign_edate;
	    }

	    public void setSign_edate(String signEdate)
	    {
		sign_edate = signEdate;
	    }

	    public File getAuth_img()
	    {
		return auth_img;
	    }

	    public void setAuth_img(File authImg)
	    {
		auth_img = authImg;
	    }
	    
	    public String getCodes()
	    {
	        return codes;
	    }
	    public void setCodes(String codes)
	    {
	        this.codes = codes;
	    }
	    /**
	     * 代理协议字典 End
	     */
}