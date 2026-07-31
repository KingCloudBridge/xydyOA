package action;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import javax.servlet.ServletContext;

import material.Supplier;
import net.sf.json.JSONObject;

import org.apache.commons.lang.StringUtils;
import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.apache.struts2.ServletActionContext;
import pojo.WeixinUserInfo;
import task.DictTask;
import util.FileUtil;
import util.JacksonUtil;
import util.ListBean;
import util.MessageUtil;
import util.PageBean;
import util.StringUtil;

import com.opensymphony.xwork2.ActionSupport;
import dao.CommonDao;
import dao.ZdDao;
import dictinfo.CAgency;
import dictinfo.CAgencyAddress;
import dictinfo.CAgencyContact;
import dictinfo.CAgencyEmployee;
import dictinfo.CAgencyQulification;
import dictinfo.CAgreement;
import dictinfo.CAuthority;
import dictinfo.CContacts;
import dictinfo.CContract;
import dictinfo.CContractAttachment;
import dictinfo.CEventType;
import dictinfo.CProjectInfo;
import dictinfo.CProjectTeamMember;
import dictinfo.XtDept;
import dictinfo.XtEmployee;
import dictinfo.YhDictCode;
import dictinfo.ZdProject;

public class ZdAction extends ActionSupport
{
	private static final long			serialVersionUID	= 1L;
	private static final Log	log	= LogFactory.getLog(ZdAction.class);
	private String						codes;
	private String						dictId;					// 缓存字典ID
	private int							limit;						// pageSize
	private int							start;						// pageNo
	private XtEmployee					xe;
	private ZdDao						zdDao;
	private DictTask					dictTask;
	private String						jsonString			= "";
	private XtDept						xd;
	
	private ZdProject					zp;
	
	private String						empCode;
	private String						provinceCode;
	// 项目信息列表
	private List<CProjectInfo>			cProjectInfoList;
	
	private CProjectInfo				cpi;
	
	// 项目团队信息列表
	private List<CProjectTeamMember>	cProjectTeamMemberList;
	private CProjectTeamMember			cptm;
	
	private CommonDao					commonDao;
	
	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}
	
	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}
	
	private Supplier supplier;
	
	public Supplier getSupplier()
	{
		return supplier;
	}

	public void setSupplier(Supplier supplier)
	{
		this.supplier = supplier;
	}

	@SuppressWarnings("unchecked")
	public String getSupplierInfo()
	{
		PageBean bean = zdDao.getSupplierInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	public String saveSupplier()
	{
		boolean flag = false;
		supplier = (Supplier) JacksonUtil.getEntityFromJson(jsonString, Supplier.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.saveSupplier(supplier);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	public String updateSupplier()
	{
		boolean flag = false;
		supplier = (Supplier) JacksonUtil.getEntityFromJson(jsonString, Supplier.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateSupplier(supplier);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	private Integer sId;
	
	public Integer getSId()
	{
		return sId;
	}

	public void setSId(Integer sId)
	{
		this.sId = sId;
	}

	public String delSupplier()
	{
		boolean flag = false;
		flag = zdDao.delSupplier(sId);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 获取产品信息列表
	@SuppressWarnings("unchecked")
	public String getProjectList()
	{
		PageBean bean = zdDao.getProjectInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存产品信息
	public String saveProject()
	{
		boolean flag = false;
		zp = (ZdProject) JacksonUtil.getEntityFromJson(jsonString, ZdProject.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.saveProject(zp);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改产品
	public String updateProject()
	{
		boolean flag = false;
		zp = (ZdProject) JacksonUtil.getEntityFromJson(jsonString, ZdProject.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateProject(zp);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除产品信息
	public String delProject()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		for (int i = 0; i < arry.length; i++)
		{
			flag = zdDao.delProject(arry[i]);
			if (!flag)
			{
				break;
			}
		}
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	
	/** 获取缓存字典列表 */
	public String listDictBean()
	{
		try
		{
			ListBean bean = new ListBean(dictTask.loadBeans());
			setJsonString(JacksonUtil.getJsonFromEntity(bean, null));
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	/** 缓存字典 */
	public String cacheDictBean()
	{
		if (dictId.equals("all"))
		{ // 如果参数为 All 则缓存所有的Bean
			boolean[] flag = dictTask.cacheAllBean();
			setJsonString(JacksonUtil.getJsonFromEntity(flag, null));
		} else
		{
			setJsonString("[" + dictTask.cacheBean(dictId) + "]");
		}
		
		return SUCCESS;
	}
	
	// 获取员工信息列表
	@SuppressWarnings("unchecked")
	public String getEmployeeList()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = zdDao.getEmployeeInfo(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存员工信息
	public String saveEmployee()
	{
		xe = (XtEmployee) JacksonUtil.getEntityFromJson(jsonString, XtEmployee.class, "yyyy-MM-dd");
		try
		{
			//后台自动生成最大的编码
			String code = zdDao.getMaxCode();
			xe.setCode(code);
			zdDao.saveEmployee(xe);
			//zdDao.saveEmployeeXYDY(xe);
			//找到对应的部门 找到部门对应的微信企业号对应的编码
			XtDept dept = zdDao.getDeptInfo(xe.getDept_code());
			WeixinUserInfo wx = new WeixinUserInfo();
			wx.setUserid(xe.getContact_mobile_phone());
			wx.setName(xe.getName());
			wx.setDepartment(dept.getRef_wx());
			wx.setPosition(xe.getPosition());
			wx.setMobile(xe.getContact_mobile_phone());
			wx.setGender(xe.getGender());
			wx.setEmail(xe.getContact_email());
			String message = JacksonUtil.getJsonFromEntity(wx, null);
			log.info("message====="+message);
			boolean flag = MessageUtil.createWXEmp(message);
			log.info("flag====="+flag);
			if(flag){
				setJsonString("{success:true}");
			}else {
				setJsonString("{failure:true}");
			}
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	// 修改员工信息
	public String updateEmployee()
	{
		xe = (XtEmployee) JacksonUtil.getEntityFromJson(jsonString, XtEmployee.class, "yyyy-MM-dd");
		try
		{
			zdDao.updateEmployee(xe);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
		
	}
	
	// 删除员工信息
	public String delEmployee()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		for (int i = 0; i < arry.length; i++)
		{
			try
			{
				zdDao.delEmployee(arry[i]);
				XtEmployee employee= zdDao.getEmployee(arry[i]);
				zdDao.delEmployeeXYDY(employee);
				MessageUtil.delWXEmp(employee.getContact_weichat_no());
				flag = true;
			} catch (Exception e)
			{
				flag = false;
				setJsonString("{success:false}");
				e.printStackTrace();
			}
		}
		if (flag)
		{
			setJsonString("{success:true}");
		}
		return SUCCESS;
	}
	
	// 获取部门信息列表
	@SuppressWarnings("unchecked")
	public String getDeptList()
	{
		PageBean bean = zdDao.getDeptInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存部门信息
	public String saveDept()
	{
		boolean flag = false;
		xd = (XtDept) JacksonUtil.getEntityFromJson(jsonString, XtDept.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.saveDept(xd);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改部门
	public String updateDept()
	{
		boolean flag = false;
		xd = (XtDept) JacksonUtil.getEntityFromJson(jsonString, XtDept.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateDept(xd);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除部门信息
	public String delDept()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		for (int i = 0; i < arry.length; i++)
		{
			flag = zdDao.delDept(arry[i]);
			if (!flag)
			{
				break;
			}
		}
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 获取项目信息列表
	@SuppressWarnings( { "unchecked" })
	public String getCProjectList()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = zdDao.getCProjectInfo(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存项目信息
	public String saveCProjectInfo()
	{
		boolean flag = false;
		cpi = (CProjectInfo) JacksonUtil.getEntityFromJson(jsonString, CProjectInfo.class, "yyyy-MM-dd hh:mm:ss");
		cpi.setPrj_code(commonDao.getNewDateId("max_prj_code", "yyyyMMdd", 4));
		cpi.setCreate_time(new Timestamp(new Date().getTime()));
		cpi.setStatus("1");
		cpi.setReg_flag("1");
		flag = zdDao.saveCProject(cpi);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改项目
	public String updateCProjectInfo()
	{
		boolean flag = false;
		cpi = (CProjectInfo) JacksonUtil.getEntityFromJson(jsonString, CProjectInfo.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateCProject(cpi);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除项目信息
	public String delCProjectInfo()
	{
		boolean flag = false;
		flag = zdDao.delCProject(codes);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	// 获取项目团队信息列表
	@SuppressWarnings("unchecked")
	public String getCProjectTeamMemberList()
	{
		PageBean bean = zdDao.getCProjectTeamMemberInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 获取项目团队成员信息列表
	private String	team_code;
	
	@SuppressWarnings("unchecked")
	public String getMemberDetailList()
	{
		PageBean bean = zdDao.getTeamMemberById(limit, start, team_code);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存项目团队成员信息
	public String saveCProjectTeamMember()
	{
		boolean flag = false;
		cptm = (CProjectTeamMember) JacksonUtil.getEntityFromJson(jsonString, CProjectTeamMember.class, "yyyy-MM-dd hh:mm:ss");
		if ("".equals(cptm.getTeam_code()) || null == cptm.getTeam_code())
		{
			Integer teamCode = commonDao.getNewId("max_team_code");
			cptm.setTeam_code(teamCode.toString());
		}
		// 团队默认是启用
		cptm.setStatus("1");
		flag = zdDao.saveCProjectTeamMember(cptm);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改项目团队成员
	public String updateCProjectTeamMember()
	{
		boolean flag = false;
		cptm = (CProjectTeamMember) JacksonUtil.getEntityFromJson(jsonString, CProjectTeamMember.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateCProjectTeamMember(cptm);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除团队成员信息
	public String delCProjectTeamMember()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		flag = zdDao.delTeam(arry[0]);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 删除项目团队成员信息 物理删除 暂时未使用
	public String delProjectTeamMember()
	{
		boolean flag = false;
		cptm = (CProjectTeamMember) JacksonUtil.getEntityFromJson(jsonString, CProjectTeamMember.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.delCProjectTeamMember(cptm);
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
	 * 联系人、合同、代理协议字典Action
	 * 
	 * @author Pumbaa
	 * @2015-5-18 10:49:38
	 */
	private CAgreement					cagreement;
	private CContacts					ccontacts;
	private CContract					ccontract;
	private CContractAttachment			ccontractattachment;
	private List<CContractAttachment>	contractAttachmentList;
	
	private File						img;
	private String						code;
	private String						id;
	
	// 获取联系人信息列表
	@SuppressWarnings("unchecked")
	public String getContactsList()
	{
		PageBean bean = zdDao.getContactsInfo(limit, start, code, id, agencycode);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存联系人信息
	public String saveContacts()
	{
		ccontacts = (CContacts) JacksonUtil.getEntityFromJson(jsonString, CContacts.class, "yyyy-MM-dd hh:mm:ss");
		ccontacts.setCont_code(commonDao.getNewId("max_cont_code") + "");
		
		CAgencyContact ac = new CAgencyContact(code, ccontacts.getCont_code(), "1", "");
		try
		{
			zdDao.saveContacts(ccontacts, ac);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	// 修改联系人信息
	public String updateContacts()
	{
		ccontacts = (CContacts) JacksonUtil.getEntityFromJson(jsonString, CContacts.class, "yyyy-MM-dd hh:mm:ss");
		try
		{
			zdDao.updateContacts(ccontacts);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
		
	}
	
	// 删除联系人信息
	public String delContacts()
	{
		ccontacts = (CContacts) JacksonUtil.getEntityFromJson(jsonString, CContacts.class, "yyyy-MM-dd");
		ccontacts.setStatus("0");
		
		CAgencyContact ac = new CAgencyContact(code, ccontacts.getCont_code(), "1", "");
		try
		{
			zdDao.delContacts(ccontacts, ac);
		} catch (Exception e)
		{
			setJsonString("{success:false}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	// 获取合同信息列表
	@SuppressWarnings("unchecked")
	public String getContractList()
	{
		PageBean bean = zdDao.getContractInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存合同信息
	public String saveContract()
	{
		ccontract = (CContract) JacksonUtil.getEntityFromJson(jsonString, CContract.class, "yyyy-MM-dd");
		ccontract.setContract_code(commonDao.getNewDateId("max_contract_code", "yyyyMMdd", 4));
		try
		{
			ccontract.setCreate_date(new Timestamp(new Date().getTime()));
			zdDao.saveContract(ccontract);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	// 修改合同信息
	public String updateContract()
	{
		ccontract = (CContract) JacksonUtil.getEntityFromJson(jsonString, CContract.class, "yyyy-MM-dd");
		zdDao.updateContract(ccontract);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	// 删除合同信息
	public String delContract()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		for (int i = 0; i < arry.length; i++)
		{
			try
			{
				zdDao.delContract(arry[i]);
				flag = true;
			} catch (Exception e)
			{
				flag = false;
				setJsonString("{success:false}");
				e.printStackTrace();
			}
		}
		if (flag)
		{
			setJsonString("{success:true}");
		}
		return SUCCESS;
	}
	
	// 获取合同附件列表
	public String getContractAttachmentList()
	{
		if (codes != null && !codes.equals(""))
		{
			contractAttachmentList = zdDao.getContractAttachmentListByCode(codes);
			String json = JacksonUtil.getJsonFromEntity(contractAttachmentList, "yyyy-MM-dd HH:mm:ss");
			this.setJsonString(json);
		} else
			this.setJsonString("{success:true}");
		
		return SUCCESS;
	}
	
	// 添加合同附件
	public String saveContractAttachment()
	{
		ccontractattachment = (CContractAttachment) JacksonUtil.getEntityFromJson(jsonString, CContractAttachment.class, "yyyy-MM-dd");
		String filename = ccontractattachment.getFile_name();
		ccontractattachment.setFile_name(filename.substring(filename.lastIndexOf('\\') + 1, filename.lastIndexOf('.')));
		ccontractattachment.setFile_type((filename.substring(filename.lastIndexOf('.') + 1)).toLowerCase());
		ccontractattachment.setCreate_time(new Date());
		ccontractattachment.setItem_id(commonDao.getMaxSubId("item_id", "dbo.c_contract_attachment", "contract_code", ccontractattachment.getContract_code()));
		try
		{
			InputStream in = new FileInputStream(img);
			byte[] photo = new byte[in.available()];
			in.read(photo);
			in.close();
			
			ccontractattachment.setFile_size(photo.length);
			ccontractattachment.setFile_content(photo);
			
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		zdDao.saveContractAttachment(ccontractattachment);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	// 删除合同附件
	public String delContractAttament()
	{
		boolean flag = false;
		CContractAttachment cca = (CContractAttachment) JacksonUtil.getEntityFromJson(jsonString, CContractAttachment.class, "yyyy-MM-dd");
		try
		{
			zdDao.delContractAttachment(cca);
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			setJsonString("{success:false}");
			e.printStackTrace();
		}
		if (flag)
		{
			setJsonString("{success:true}");
		}
		return SUCCESS;
	}
	
	// 下载合同图片
	public String downloadContractPic()
	{
		CContractAttachment cca = zdDao.getContractAttachmentByIds(code, id);
		
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload/tempAttachments/";
		String fileName = new SimpleDateFormat("yyyyMMddhhmmss").format(new Date()) + "_" + new Random().nextInt(1000) + "." + cca.getFile_type();
		// String fileName = cca.getFile_name()+"."+cca.getFile_type();
		try
		{
			String attaPath = context.getRealPath(dir + fileName);
			if (cca.getFile_content() != null)
			{
				FileOutputStream out = new FileOutputStream(new File(attaPath));
				out.write(cca.getFile_content());
				out.close();
				
				setJsonString("{\"path\":\"" + dir + "\",\"filename\":\"" + fileName + "\",\"type\":\"" + cca.getFile_type() + "\"}");
			} else
				setJsonString("");
		} catch (Exception e)
		{
			e.printStackTrace();
		}
		return SUCCESS;
	}
	
	// 下载合同附件
	public InputStream getDownloadContractAttachment() throws Exception
	{
		CContractAttachment cca = zdDao.getContractAttachmentByIds(code, id);
		String fname = cca.getFile_name() + "." + cca.getFile_type();
		this.setCode(new String(fname.getBytes("GBK"), "ISO-8859-1"));
		return new ByteArrayInputStream(cca.getFile_content());
	}
	
	// 获取代理协议信息列表
	@SuppressWarnings("unchecked")
	public String getAgreementList()
	{
		PageBean bean = zdDao.getAgreementInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存代理协议信息
	public String saveAgreement()
	{
		cagreement = (CAgreement) JacksonUtil.getEntityFromJson(jsonString, CAgreement.class, "yyyy-MM-dd");
		
		cagreement.setAgree_code(commonDao.getNewId("max_agree_code") + "");
		if (this.img != null)
		{
			
			try
			{
				InputStream in = new FileInputStream(img);
				byte[] photo = new byte[in.available()];
				in.read(photo);
				in.close();
				
				cagreement.setAgree_img(photo);
				
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		}
		zdDao.saveAgreement(cagreement);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	// 修改代理协议信息
	public String updateAgreement()
	{
		cagreement = (CAgreement) JacksonUtil.getEntityFromJson(jsonString, CAgreement.class, "yyyy-MM-dd");
		
		if (this.img != null)
		{
			
			try
			{
				InputStream in = new FileInputStream(img);
				byte[] photo = new byte[in.available()];
				in.read(photo);
				in.close();
				
				cagreement.setAgree_img(photo);
				
			} catch (Exception e)
			{
				setJsonString("{failure:true}");
				e.printStackTrace();
			}
		} else
		{
			CAgreement tempAgreement = zdDao.downloadAgreementImg(this.cagreement.getAgree_code());
			cagreement.setAgree_img(tempAgreement.getAgree_img());
		}
		zdDao.updateAgreement(cagreement);
		setJsonString("{success:true}");
		
		return SUCCESS;
	}
	
	// 删除代理协议信息
	public String delAgreement()
	{
		boolean flag = false;
		String[] arry = codes.toString().split(",");
		for (int i = 0; i < arry.length; i++)
		{
			try
			{
				zdDao.delAgreement(arry[i]);
				flag = true;
			} catch (Exception e)
			{
				flag = false;
				setJsonString("{success:false}");
				e.printStackTrace();
			}
		}
		if (flag)
		{
			setJsonString("{success:true}");
		}
		return SUCCESS;
	}
	
	// 载入图片
	public String downloadAgreementImg()
	{
		CAgreement agree = zdDao.downloadAgreementImg(codes);
		
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload/tempAttachments/";
		String fileName = new SimpleDateFormat("yyyyMMddhhmmss").format(new Date()) + "_" + new Random().nextInt(1000) + ".jpg";
		try
		{
			String imgPath = context.getRealPath(dir + fileName);
			if (agree.getAgree_img() != null)
			{
				FileOutputStream out = new FileOutputStream(new File(imgPath));
				out.write(agree.getAgree_img());
				out.close();
				
				setJsonString("{\"url\":\"" + dir + fileName + "\",\"type\":\"jpg\"}");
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
	
	/**
	 * 联系人、合同、代理协议字典Action End
	 */
	
	/**
	 * 事件类型字典 action
	 * 
	 * @author aaron
	 * @date : 2015-5-18 下午03:32:14
	 */
	private CEventType			ceventtype;
	private List<CEventType>	eventtypeList;
	
	// 获取事件类型列表
	@SuppressWarnings("unchecked")
	public String getEventTypeList()
	{
		PageBean bean = zdDao.getEventTypeInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 保存事件类型信息
	public String saveEventType()
	{
		boolean flag = false;
		ceventtype = (CEventType) JacksonUtil.getEntityFromJson(jsonString, CEventType.class, "yyyy-MM-dd hh:mm:ss");
		// Integer eventCode = commonDao.getNewId("max_event_code");
		// ceventtype.setCode(eventCode.toString());
		flag = zdDao.saveEventType(ceventtype);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改事件类型信息
	public String updateEventType()
	{
		boolean flag = false;
		ceventtype = (CEventType) JacksonUtil.getEntityFromJson(jsonString, CEventType.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateEventType(ceventtype);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除事件类型信息
	public String delEventType()
	{
		boolean flag = false;
		ceventtype = (CEventType) JacksonUtil.getEntityFromJson(jsonString, CEventType.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.delEventType(ceventtype);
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
	 * 事件类型字典 action END
	 */
	
	/**
	 * 医疗机构字典
	 */
	private CAgency	agencyinfo;
	
	// 获取机构字典（分页）
	@SuppressWarnings("unchecked")
	public String getAgencyList()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = null;
			try
			{
				jasonObject = JSONObject.fromObject(jsonString);
			} catch (Exception e)
			{
				e.printStackTrace();
			}
			map = (Map) jasonObject;
		}
		boolean all = zdDao.checkAuthority(codes);
		PageBean bean = zdDao.getAgencyInfo(limit, start, codes, all, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 检查机构名称已存在
	public String checkAgencyName()
	{
		try
		{
			if (zdDao.checkAgencyName(codes))
			{
				setJsonString("{available: false}");
			} else
			{
				setJsonString("{available: true}");
			}
		} catch (Exception e)
		{
			e.printStackTrace();
			setJsonString("{success:false}");
		}
		return SUCCESS;
	}
	
	// 保存机构字典
	public String saveCAgency()
	{
		boolean flag = false;
		boolean flag1 = false;
		agencyinfo = (CAgency) JacksonUtil.getEntityFromJson(jsonString, CAgency.class, "yyyy-MM-dd hh:mm:ss");
		Integer Hid = commonDao.getNewId("max_agency_code");
		agencyinfo.setAgency_code(Hid.toString());
		agencyinfo.setStatus("1");
		String agencyName = agencyinfo.getAgency_name();
		String expressAddress=agencyinfo.getExpress_address();
		String relationship = agencyinfo.getRelationship();
		String tel = agencyinfo.getPhone();
		String memo = agencyinfo.getMemo();
		flag = zdDao.saveAgency(agencyinfo);
		
		CAgencyAddress address = new CAgencyAddress();
		address.setAgency_code(Hid.toString());
		address.setSerial_id(1);
		address.setHosp_name(agencyName);
		if (StringUtils.isNotEmpty(expressAddress))
		{
			address.setAddress(StringUtil.replaceBlank(expressAddress));
		}
		address.setAddress(expressAddress);
		address.setRelationship(relationship);
		address.setTel(tel);
		address.setMemo(memo);
		zdDao.saveAgencyAddress(address);
		
		CAgencyEmployee cae = new CAgencyEmployee();
		cae.setAgency_code(agencyinfo.getAgency_code());
		cae.setEmp_code(codes);
		flag1 = zdDao.modifyAgencyRef(cae, 1);
		if (flag && flag1)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改机构字典
	public String updateCAgency()
	{
		boolean flag = false;
		agencyinfo = (CAgency) JacksonUtil.getEntityFromJson(jsonString, CAgency.class, "yyyy-MM-dd hh:mm:ss");
		agencyinfo.setStatus("1");
		flag = zdDao.updateAgency(agencyinfo);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除机构字典
	public String delCAgency()
	{
		boolean flag = false;
		boolean flag1 = false;
		agencyinfo = (CAgency) JacksonUtil.getEntityFromJson(jsonString, CAgency.class, "yyyy-MM-dd hh:mm:ss");
		agencyinfo.setStatus("0");
		flag = zdDao.delAgency(agencyinfo);
		
		CAgencyEmployee cae = new CAgencyEmployee();
		cae.setAgency_code(agencyinfo.getAgency_code());
		cae.setEmp_code(codes);
		flag1 = zdDao.modifyAgencyRef(cae, 0);
		if (flag && flag1)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	private CAgencyContact			cag;
	private List<CAgencyContact>	cagList;
	
	// 获取机构联系人信息列表
	public String queCAgencyContactList()
	{
		try
		{
			cagList = zdDao.getCAgencyContactList();
			String json = JacksonUtil.getJsonFromEntity(cagList, null);
			this.setJsonString(json);
		} catch (Exception e)
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 获取机构联系信息列表
	@SuppressWarnings("unchecked")
	public String getCAgencyContactList()
	{
		PageBean bean = zdDao.getCAgencyContactInfo(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 通过id获取联系人信息
	private String	agency_code;
	
	@SuppressWarnings("unchecked")
	public String getAgencyContactByID()
	{
		PageBean bean = zdDao.getAgencyContactById(limit, start, agencycode);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 增加机构联系人信息
	public String saveCAgencyContact()
	{
		boolean flag = false;
		cag = (CAgencyContact) JacksonUtil.getEntityFromJson(jsonString, CAgencyContact.class, "yyyy-MM-dd hh:mm:ss");
		// 团队默认是启用
		cag.setAgency_code(agency_code);
		flag = zdDao.saveCAgencyContact(cag);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 修改机构联系人updateCAgencyContact
	public String updateCAgencyContact()
	{
		boolean flag = false;
		cag = (CAgencyContact) JacksonUtil.getEntityFromJson(jsonString, CAgencyContact.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.updateCAgencyContact(cag);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
		
	}
	
	// 删除机构联系人信息
	public String delCAgencyContact()
	{
		boolean flag = false;
		cag = (CAgencyContact) JacksonUtil.getEntityFromJson(jsonString, CAgencyContact.class, "yyyy-MM-dd hh:mm:ss");
		// cac.setAgent_id(Integer.toString(agent_id));
		flag = zdDao.delCAgencyContact(cag);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 获取机构备注信息
	private String	agencycode;
	
	public String getCAgencyInfo()
	{
		try
		{
			agencyinfo = zdDao.getAgencyInfo(agencycode);
			// String json = JacksonUtil.getJsonFromEntity(ca, null);
			String json = agencyinfo.getAgency_info();
			this.setJsonString(json);
		} catch (Exception e)
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 更新机构备注信息
	public String updateCAgencyInfo()
	{
		agencyinfo = (CAgency) JacksonUtil.getEntityFromJson(jsonString, CAgency.class, "yyyy-MM-dd hh:mm:ss");
		try
		{
			zdDao.updateAgencyInfo(agencyinfo);
			this.setJsonString("{success:true}");
		} catch (Exception e)
		{
			e.printStackTrace();
			this.setJsonString("{failure:true}");
		}
		this.setJsonString("{success:true}");
		return SUCCESS;
	}
	
	/*
	 * 医疗机构字典 END
	 */
	/*
	 * 机构资历
	 */
	private CAgencyQulification			caq;
	private List<CAgencyQulification>	caqList;
	
	// 获取机构资质列表
	@SuppressWarnings("unchecked")
	public String getAgencyQulificationList()
	{
		try
		{
			PageBean bean = zdDao.getCAgencyQulificationListByCode(limit, start, agency_code);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
		} catch (Exception e)
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 添加机构资质
	private File	qulification_img;
	
	public String saveAgencyQulification()
	{
		caq = (CAgencyQulification) JacksonUtil.getEntityFromJson(jsonString, CAgencyQulification.class, "yyyy-MM-dd");
		caq.setCreate_time(new Date());
		
		caq.setQulification_id(commonDao.getMaxSubId("qulification_id", "dbo.c_agency_qulification", "agency_code", caq.getAgency_code()));
		
		try
		{
			InputStream in = new FileInputStream(qulification_img);
			byte[] photo = new byte[in.available()];
			in.read(photo);
			in.close();
			
			caq.setQulification_img(photo);
			
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		zdDao.saveAgencyQulification(caq);
		setJsonString("{success:true}");
		return SUCCESS;
	}
	
	// 删除机构资质
	public String delAgencyQulification()
	{
		boolean flag = false;
		CAgencyQulification ccaq = (CAgencyQulification) JacksonUtil.getEntityFromJson(jsonString, CAgencyQulification.class, "yyyy-MM-dd");
		try
		{
			zdDao.delAgencyQulification(ccaq);
			flag = true;
		} catch (Exception e)
		{
			flag = false;
			setJsonString("{success:false}");
			e.printStackTrace();
		}
		if (flag)
		{
			setJsonString("{success:true}");
		}
		return SUCCESS;
	}
	
	// 载入资质图片
	private String	qulification_id;
	
	public String downAgencyQulificationImg()
	{
		CAgencyQulification ccaq = zdDao.getAgencyQulificationByIds(agency_code, qulification_id);
		
		ServletContext context = ServletActionContext.getServletContext();
		String dir = "upload/tempAttachments/";
		String fileName = new SimpleDateFormat("yyyyMMddhhmmss").format(new Date()) + "_" + new Random().nextInt(1000) + ".jpg";
		try
		{
			String imgPath = context.getRealPath(dir + fileName);
			if (ccaq.getQulification_img() != null)
			{
				FileOutputStream out = new FileOutputStream(new File(imgPath));
				out.write(ccaq.getQulification_img());
				out.close();
				
				setJsonString("{\"url\":\"" + dir + fileName + "\",\"type\":\"jpg\"}");
			} else
				setJsonString("");
		} catch (Exception e)
		{
			e.printStackTrace();
		}
		return SUCCESS;
	}
	// 获取机构地址列表
	@SuppressWarnings("unchecked")
	public String getAgencyAddressList()
	{
		try
		{
			PageBean bean = zdDao.getCAgencyAddressList(limit, start, agency_code);
			String json = JacksonUtil.getJsonFromEntity(bean, null);
			this.setJsonString(json);
		} catch (Exception e)
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	// 获取机构地址列表
	public String getCAgencyAddressListByCode()
	{
		try
		{
			List<Object[]> list = zdDao.getCAgencyAddressListByCode(agency_code);
			String json = JacksonUtil.getJsonFromEntity(list, null);
			this.setJsonString(json);
		} catch (Exception e)
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	private CAgencyAddress			address;
	// 添加机构地址
	public String saveAgencyAddress()
	{
		try
		{
			address = (CAgencyAddress) JacksonUtil.getEntityFromJson(jsonString, CAgencyAddress.class, "yyyy-MM-dd");
			address.setSerial_id(commonDao.getMaxSubId("serial_id", "dbo.c_agency_address", "agency_code", address.getAgency_code()));
			
			address.setAddress(StringUtil.replaceBlank(address.getAddress()));
			zdDao.saveAgencyAddress(address);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	// 添加机构地址
	public String updateAgencyAddress()
	{
		try
		{
			address = (CAgencyAddress) JacksonUtil.getEntityFromJson(jsonString, CAgencyAddress.class, "yyyy-MM-dd");
			address.setAddress(StringUtil.replaceBlank(address.getAddress()));
			zdDao.updateAgencyAddress(address);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			setJsonString("{failure:true}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	// 删除机构地址
	public String delAgencyAddress()
	{
		try
		{
			CAgencyAddress address = (CAgencyAddress) JacksonUtil.getEntityFromJson(jsonString, CAgencyAddress.class, "yyyy-MM-dd");
			zdDao.delAgencyAddress(address);
		} catch (Exception e)
		{
			setJsonString("{success:false}");
			e.printStackTrace();
		}
		return SUCCESS;
	}
	/*
	 * 机构资历END
	 */

	/**
	 * 经理职权字典
	 * 
	 * @author aaron
	 * @date : 2015-8-6 下午03:07:44
	 */
	// 经理职权字典Action
	private CAuthority			cau;
	private List<CAuthority>	cauList;
	
	// 获取经理信息(分页)
	@SuppressWarnings("unchecked")
	public String getManagerAuthority()
	{
		PageBean bean = zdDao.getManagerAuthority(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 添加经理信息
	public String saveManagerAuthority()
	{
		boolean flag = false;
		cau = (CAuthority) JacksonUtil.getEntityFromJson(jsonString, CAuthority.class, "yyyy-MM-dd hh:mm:ss");
		// Integer Hid = commonDao.getNewId("max_agency_code");
		// agencyinfo.setAgency_code(Hid.toString());
		// agencyinfo.setStatus("1");
		flag = zdDao.saveManagerAuthority(cau);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 删除经理信息
	public String delManagerAuthority()
	{
		boolean flag = false;
		cau = (CAuthority) JacksonUtil.getEntityFromJson(jsonString, CAuthority.class, "yyyy-MM-dd hh:mm:ss");
		// agencyinfo.setStatus("0");
		flag = zdDao.delManagerAuthority(cau);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	private String	manager_code;
	
	// 获取经理_员工信息(分页)
	@SuppressWarnings("unchecked")
	public String getManagerAuthorityEmp()
	{
		PageBean bean = zdDao.getManagerAuthorityEmp(limit, start, manager_code);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 添加经理_员工信息
	public String saveManagerAuthorityEmp()
	{
		boolean flag = false;
		cau = (CAuthority) JacksonUtil.getEntityFromJson(jsonString, CAuthority.class, "yyyy-MM-dd hh:mm:ss");
		// Integer Hid = commonDao.getNewId("max_agency_code");
		// agencyinfo.setAgency_code(Hid.toString());
		// agencyinfo.setStatus("1");
		flag = zdDao.saveManagerAuthorityEmp(cau);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 删除经理_员工信息
	public String delManagerAuthorityEmp()
	{
		boolean flag = false;
		cau = (CAuthority) JacksonUtil.getEntityFromJson(jsonString, CAuthority.class, "yyyy-MM-dd hh:mm:ss");
		// agencyinfo.setStatus("0");
		flag = zdDao.delManagerAuthorityEmp(cau);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 经理职权字典END
	
	/**
	 * 员工-医疗机构字典
	 * 
	 * @author aaron
	 * @date : 2015-8-13 下午03:07:44
	 */
	// 员工-医疗机构字典Action
	private CAgencyEmployee			cae;
	private List<CAgencyEmployee>	caeList;
	
	// 获取员工信息(分页)
	@SuppressWarnings("unchecked")
	public String getAgencyEmployee()
	{
		PageBean bean = zdDao.getAgencyEmployee(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 添加员工信息
	public String saveAgencyEmployee()
	{
		boolean flag = false;
		cae = (CAgencyEmployee) JacksonUtil.getEntityFromJson(jsonString, CAgencyEmployee.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.saveAgencyEmployee(cae);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 删除员工信息
	public String delAgencyEmployee()
	{
		boolean flag = false;
		flag = zdDao.delAgencyEmployee(codes);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	private String	emp_code;
	
	// 获取员工-医疗机构信息(分页)
	@SuppressWarnings("unchecked")
	public String getAgencyEmployeeDetail()
	{
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = null;
			try
			{
				jasonObject = JSONObject.fromObject(jsonString);
			} catch (Exception e)
			{
				e.printStackTrace();
			}
			map = (Map) jasonObject;
		}
		PageBean bean = zdDao.getAgencyEmployeeDetail(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 添加员工-医疗机构信息
	public String saveAgencyEmployeeDetail()
	{
		boolean flag = false;
		cae = (CAgencyEmployee) JacksonUtil.getEntityFromJson(jsonString, CAgencyEmployee.class, "yyyy-MM-dd hh:mm:ss");
		flag = zdDao.saveAgencyEmployeeDetail(cae);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 删除员工-医疗机构信息
	public String delAgencyEmployeeDetail()
	{
		boolean flag = false;
		cae = (CAgencyEmployee) JacksonUtil.getEntityFromJson(jsonString, CAgencyEmployee.class, "yyyy-MM-dd hh:mm:ss");
		// agencyinfo.setStatus("0");
		flag = zdDao.delAgencyEmployeeDetail(cae);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{success:false}");
		}
		
		return SUCCESS;
	}
	
	// 添加员工-医疗机构信息
	public String batchAddAgency()
	{
		boolean flag = false;
		provinceCode = provinceCode.replace("[", "(").replace("]", ")").replace("\"", "'");
		System.out.println(provinceCode);
		flag = zdDao.batchAddAgency(empCode, provinceCode);
		if (flag)
		{
			this.setJsonString("{success:true}");
		} else
		{
			this.setJsonString("{failure:true}");
		}
		return SUCCESS;
	}
	
	// 员工-医疗机构字典END
	
	private String		catalog;
	private YhDictCode	yhDictCode	= new YhDictCode();
	
	public String getCatalog()
	{
		return catalog;
	}
	
	public void setCatalog(String catalog)
	{
		this.catalog = catalog;
	}
	
	public YhDictCode getYhDictCode()
	{
		return yhDictCode;
	}
	
	public void setYhDictCode(YhDictCode yhDictCode)
	{
		this.yhDictCode = yhDictCode;
	}
	
	// 获取药盒字典
	@SuppressWarnings("unchecked")
	public String getCassetteList()
	{
		PageBean bean = zdDao.getCassetteInfo(limit, start, catalog);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 获取药盒字典分类名
	@SuppressWarnings("unchecked")
	public String getCasCatalogList()
	{
		PageBean bean = zdDao.getCasCatalogDao(limit, start);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	// 添加药盒操作字典项
	@SuppressWarnings("unchecked")
	public String saveAddDictCas()
	{
		boolean flag = false;
		
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = null;
			try
			{
				jasonObject = JSONObject.fromObject(jsonString);
			} catch (Exception e)
			{
				e.printStackTrace();
			}
			map = (Map) jasonObject;
		}
		yhDictCode.setCatalog(map.get("catalog"));
		yhDictCode.setCode(map.get("code"));
		yhDictCode.setName(map.get("name"));
		yhDictCode.setPy_code(map.get("py_code"));
		yhDictCode.setDict_desc(map.get("dict_desc"));
		yhDictCode.setDeleted_flag("0");
		List<YhDictCode> list = new ArrayList<YhDictCode>();
		list = zdDao.isExist(yhDictCode);
		if (list.isEmpty())
		{
			flag = zdDao.saveAddDictCas(yhDictCode);
			if (flag)
			{
				this.setJsonString("{success:true}");
			} else
			{
				this.setJsonString("{failure:true}");
			}
			return SUCCESS;
		} else
		{
			flag = zdDao.updateAddDictCas(yhDictCode);
			try
			{
				this.setJsonString("{success:true}");
			} catch (Exception e)
			{
				String exc = "Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage();
				setJsonString("{\"错误\":\"" + exc + "\"}");
				e.printStackTrace();
				System.out.println("Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage());
			}
			return SUCCESS;
		}
	}
	
	// 修改药盒操作字典项
	@SuppressWarnings("unchecked")
	public String updateDictCas()
	{
		Map<String, String> map = new HashMap<String, String>();
		System.out.println("jsonString" + jsonString);
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = null;
			try
			{
				jasonObject = JSONObject.fromObject(jsonString);
			} catch (Exception e)
			{
				e.printStackTrace();
			}
			map = (Map) jasonObject;
		}
		yhDictCode.setCatalog(map.get("catalog"));
		yhDictCode.setCode(map.get("code"));
		yhDictCode.setName(map.get("name"));
		yhDictCode.setPy_code(map.get("py_code"));
		yhDictCode.setDict_desc(map.get("dict_desc"));
		yhDictCode.setDeleted_flag("0");
		zdDao.updateAddDictCas(yhDictCode);
		setJsonString("{success:true}");
		try
		{
			zdDao.updateAddDictCas(yhDictCode);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			String exc = "Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage();
			setJsonString("{\"错误\":\"" + exc + "\"}");
			e.printStackTrace();
			System.out.println("Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage());
		}
		
		return SUCCESS;
	}
	
	// 删除药盒操作字典项
	public String delDictCas()
	{
		
		yhDictCode = (YhDictCode) JacksonUtil.getEntityFromJson(jsonString, YhDictCode.class, "yyyy-MM-dd");
		yhDictCode.setDeleted_flag("1");
		setJsonString("{success:true}");
		
		try
		{
			zdDao.delDictCas(yhDictCode);
			setJsonString("{success:true}");
		} catch (Exception e)
		{
			String exc = "Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage();
			setJsonString("{\"错误\":\"" + exc + "\"}");
			e.printStackTrace();
			System.out.println("Exception:" + e.getCause().getClass() + "," + e.getCause().getMessage());
		}
		
		return SUCCESS;
	}
	
	// 根据catalog获取编号code
	@SuppressWarnings("unchecked")
	public String getDictCasList()
	{
		
		Map<String, String> map = new HashMap<String, String>();
		if (null != jsonString && !"".equals(jsonString))
		{
			// 将前台传过来的字符串参数放进map里面
			JSONObject jasonObject = JSONObject.fromObject(jsonString);
			map = (Map) jasonObject;
		}
		PageBean bean = zdDao.getDictCasListDao(limit, start, map);
		String json = JacksonUtil.getJsonFromEntity(bean, null);
		this.setJsonString(json);
		return SUCCESS;
	}
	
	/***
	 * 工作日字典End
	 */
	/**
	 * /** 预留列表
	 * 
	 * @author Bridge
	 */
	
	private String	prj_code;
	
	/**
	 * 预留列表End
	 */
	
	public String getCodes()
	{
		return codes;
	}
	
	public void setCodes(String codes)
	{
		this.codes = codes;
	}
	
	public String getDictId()
	{
		return dictId;
	}
	
	public void setDictId(String dictId)
	{
		this.dictId = dictId;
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
	
	public XtEmployee getXe()
	{
		return xe;
	}
	
	public void setXe(XtEmployee xe)
	{
		this.xe = xe;
	}
	
	public DictTask getDictTask()
	{
		return dictTask;
	}
	
	public void setDictTask(DictTask dictTask)
	{
		this.dictTask = dictTask;
	}
	
	public String getJsonString()
	{
		return jsonString;
	}
	
	public void setJsonString(String jsonString)
	{
		this.jsonString = jsonString;
	}
	
	public ZdProject getZp()
	{
		return zp;
	}

	public void setZp(ZdProject zp)
	{
		this.zp = zp;
	}

	public XtDept getXd()
	{
		return xd;
	}
	
	public void setXd(XtDept xd)
	{
		this.xd = xd;
	}
	
	public List<CProjectInfo> getcProjectInfoList()
	{
		return cProjectInfoList;
	}
	
	public void setcProjectInfoList(List<CProjectInfo> cProjectInfoList)
	{
		this.cProjectInfoList = cProjectInfoList;
	}
	
	public CProjectInfo getCpi()
	{
		return cpi;
	}
	
	public void setCpi(CProjectInfo cpi)
	{
		this.cpi = cpi;
	}
	
	public List<CProjectTeamMember> getcProjectTeamMemberList()
	{
		return cProjectTeamMemberList;
	}
	
	public void setcProjectTeamMemberList(List<CProjectTeamMember> cProjectTeamMemberList)
	{
		this.cProjectTeamMemberList = cProjectTeamMemberList;
	}
	
	public CProjectTeamMember getCptm()
	{
		return cptm;
	}
	
	public void setCptm(CProjectTeamMember cptm)
	{
		this.cptm = cptm;
	}
	
	public String getTeam_code()
	{
		return team_code;
	}
	
	public void setTeam_code(String teamCode)
	{
		team_code = teamCode;
	}
	
	public CAgreement getCagreement()
	{
		return cagreement;
	}
	
	public void setCagreement(CAgreement cagreement)
	{
		this.cagreement = cagreement;
	}
	
	public CContacts getCcontacts()
	{
		return ccontacts;
	}
	
	public void setCcontacts(CContacts ccontacts)
	{
		this.ccontacts = ccontacts;
	}
	
	public CContract getCcontract()
	{
		return ccontract;
	}
	
	public void setCcontract(CContract ccontract)
	{
		this.ccontract = ccontract;
	}
	
	public File getImg()
	{
		return img;
	}
	
	public void setImg(File img)
	{
		this.img = img;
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
	
	public CEventType getCeventtype()
	{
		return ceventtype;
	}
	
	public void setCeventtype(CEventType ceventtype)
	{
		this.ceventtype = ceventtype;
	}
	
	public List<CEventType> getEventtypeList()
	{
		return eventtypeList;
	}
	
	public void setEventtypeList(List<CEventType> eventtypeList)
	{
		this.eventtypeList = eventtypeList;
	}
	
	public ZdDao getZdDao()
	{
		return zdDao;
	}
	
	public CommonDao getCommonDao()
	{
		return commonDao;
	}
	
	public CAgency getAgencyinfo()
	{
		return agencyinfo;
	}
	
	public void setAgencyinfo(CAgency agencyinfo)
	{
		this.agencyinfo = agencyinfo;
	}
	
	public CAgencyContact getCag()
	{
		return cag;
	}
	
	public void setCag(CAgencyContact cag)
	{
		this.cag = cag;
	}
	
	public List<CAgencyContact> getCagList()
	{
		return cagList;
	}
	
	public void setCagList(List<CAgencyContact> cagList)
	{
		this.cagList = cagList;
	}
	
	public String getAgency_code()
	{
		return agency_code;
	}
	
	public void setAgency_code(String agencyCode)
	{
		agency_code = agencyCode;
	}
	
	public String getAgencycode()
	{
		return agencycode;
	}
	
	public void setAgencycode(String agencycode)
	{
		this.agencycode = agencycode;
	}
	
	public CContractAttachment getCcontractattachment()
	{
		return ccontractattachment;
	}
	
	public void setCcontractattachment(CContractAttachment ccontractattachment)
	{
		this.ccontractattachment = ccontractattachment;
	}
	
	public void setContractAttachmentList(List<CContractAttachment> contractAttachmentList)
	{
		this.contractAttachmentList = contractAttachmentList;
	}
	
	public CAgencyQulification getCaq()
	{
		return caq;
	}
	
	public void setCaq(CAgencyQulification caq)
	{
		this.caq = caq;
	}
	
	public List<CAgencyQulification> getCaqList()
	{
		return caqList;
	}
	
	public void setCaqList(List<CAgencyQulification> caqList)
	{
		this.caqList = caqList;
	}
	
	public File getQulification_img()
	{
		return qulification_img;
	}
	
	public void setQulification_img(File qulificationImg)
	{
		qulification_img = qulificationImg;
	}
	
	public String getQulification_id()
	{
		return qulification_id;
	}
	
	public void setQulification_id(String qulificationId)
	{
		qulification_id = qulificationId;
	}
	
	public String getPrj_code()
	{
		return prj_code;
	}
	
	public void setPrj_code(String prjCode)
	{
		prj_code = prjCode;
	}
	
	public CAuthority getCau()
	{
		return cau;
	}
	
	public void setCau(CAuthority cau)
	{
		this.cau = cau;
	}
	
	public List<CAuthority> getCauList()
	{
		return cauList;
	}
	
	public void setCauList(List<CAuthority> cauList)
	{
		this.cauList = cauList;
	}
	
	public String getManager_code()
	{
		return manager_code;
	}
	
	public void setManager_code(String managerCode)
	{
		manager_code = managerCode;
	}
	
	public CAgencyEmployee getCae()
	{
		return cae;
	}
	
	public void setCae(CAgencyEmployee cae)
	{
		this.cae = cae;
	}
	
	public List<CAgencyEmployee> getCaeList()
	{
		return caeList;
	}
	
	public void setCaeList(List<CAgencyEmployee> caeList)
	{
		this.caeList = caeList;
	}
	
	public String getEmp_code()
	{
		return emp_code;
	}
	
	public void setEmp_code(String empCode)
	{
		emp_code = empCode;
	}
	
	public String getEmpCode()
	{
		return empCode;
	}
	
	public void setEmpCode(String empCode)
	{
		this.empCode = empCode;
	}
	
	public String getProvinceCode()
	{
		return provinceCode;
	}
	
	public void setProvinceCode(String provinceCode)
	{
		this.provinceCode = provinceCode;
	}
	
}
