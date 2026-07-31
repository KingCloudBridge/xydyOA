package dao;

import java.util.List;
import java.util.Map;

import material.Supplier;

import util.PageBean;
import dictinfo.*;

public interface ZdDao
{
	/**
	 * 设备耗材字典增删改查
	 * @return
	 */
	public List<Supplier> getSupplierList();
	public Supplier getSupplierInfo(Integer id);
	@SuppressWarnings("unchecked")
	public PageBean getSupplierInfo(int pageSize, int pageNo);
	public boolean saveSupplier(Supplier s);
	public boolean updateSupplier(Supplier s);
	public boolean delSupplier(Integer id);
	/**
	 * 获取产品信息字典
	 * @return
	 */
	public List<ZdProject> getProjectList();
	public ZdProject getProjectInfo(String code);
	@SuppressWarnings("unchecked")
	public PageBean getProjectInfo(int pageSize, int pageNo);
	public boolean saveProject(ZdProject zp);
	public boolean updateProject(ZdProject zp);
	public boolean delProject(String codes);
	
	public List<Object[]> getEmployeeList();
	public XtEmployee getEmployee(String code);
	@SuppressWarnings("unchecked")
	public PageBean getEmployeeInfo(int pageSize, int pageNo, Map<String, String> map);
	/**
	 * 获取入职员工最大编码 fangshaolei 2020-01-07
	 * @return
	 */
	public String getMaxCode();
	/**
	 * 入职员工fangshaolei 2020-01-03
	 * @param zxl
	 * @return
	 */
	public void saveEmployeeXYDY(XtEmployee e);
	public void saveEmployee(XtEmployee zxl);
	public void updateEmployee(XtEmployee zxl);
	/**
	 * 离职员工
	 * @param opName
	 * @return
	 */
	public void delEmployeeXYDY(XtEmployee e);
	public boolean delEmployee(String codes);
	public String getEmployeeByName(String name);
	public List<XtDept> getDeptList();
	public XtDept getDeptInfo(String code);
	@SuppressWarnings("unchecked")
	public PageBean getDeptInfo(int pageSize, int pageNo);
	public boolean saveDept(XtDept zxl);
	public boolean updateDept(XtDept zxl);
	public boolean delDept(String codes);
	//项目信息字典
	@SuppressWarnings("unchecked")
	public PageBean getCProjectInfo(int pageSize, int pageNo, Map<String, String> map);
	public boolean saveCProject(CProjectInfo cpi);
	public boolean updateCProject(CProjectInfo cpi);
	public boolean delCProject(String codes);
	/**
	 * 获得项目团队信息字典列表(分页) fangshaolei 2015-05-18
	 * @param pageSize
	 * @param pageNo
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean getCProjectTeamMemberInfo(int pageSize, int pageNo);
	//目团队信息字典
	@SuppressWarnings("unchecked")
	public PageBean getTeamMemberById(int pageSize, int pageNo, String team_code);
	public boolean saveCProjectTeamMember(CProjectTeamMember cptm);
	public boolean updateCProjectTeamMember(CProjectTeamMember cptm);
	public boolean delTeam(String code);
	public boolean delCProjectTeamMember(CProjectTeamMember cptm);
	/**
	 * 联系人、合同、代理协议字典DaoImp
	 * @author Pumbaa
	 * @2015-5-18 10:49:12
	 */
	// 获得联系人列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getContactsInfo(final int pageSize, final int pageNo, final String empcode, final String agencyid, final String agencycode);
	// 增加联系人信息
	public boolean saveContacts(CContacts cc, CAgencyContact ac);
	// 修改联系人信息
	public boolean updateContacts(CContacts cc);
	// 删除联系人信息
	public boolean delContacts(CContacts cc, CAgencyContact ac);
	// 获得合同列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getContractInfo(final int pageSize, final int pageNo);
	// 增加合同信息
	public boolean saveContract(CContract cc);
	// 修改合同信息
	public boolean updateContract(CContract cc);
	// 删除合同信息
	public boolean delContract(String cid);
	// 获取合同附件列表
	public List<CContractAttachment> getContractAttachmentListByCode(final String code);
	// 添加合同附件
	public boolean saveContractAttachment(CContractAttachment cca);
	// 删除合同附件
	public boolean delContractAttachment(CContractAttachment cca);
	// 获取合同附件
	public CContractAttachment getContractAttachmentByIds(String code, String id);
	// 获得代理协议列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgreementInfo(final int pageSize, final int pageNo);
	// 增加代理协议信息
	public boolean saveAgreement(CAgreement ca);
	// 修改代理协议信息
	public boolean updateAgreement(CAgreement ca);
	// 删除代理协议信息
	public boolean delAgreement(String aid);
	// 下载字典数据库图片
	public CAgreement downloadAgreementImg(String agreecode);
	public CContract downloadContractImg(String contractCode);
	//联系人、合同、代理协议字典
	// 获得事件列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getEventTypeInfo(final int pageSize, final int pageNo);
	// 增加事件信息
	public boolean saveEventType(CEventType ce);
	// 修改事件信息
	public boolean updateEventType(CEventType ce);
	// 删除事件信息
	public boolean delEventType(CEventType ce);
	 //事件类型字典
	// 获得机构列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyInfo(int pageSize,int pageNo,String empcode,boolean all, Map<String, String> map);
	// 判断是否可见全部医院信息
	public boolean checkAuthority( String empcode);
	// 检查机构名称已存在
	public boolean checkAgencyName( String agencyname);
	// 增加机构列表
	public boolean saveAgency(CAgency ch);
	// 增加医院所属员工连接表信息
	public boolean modifyAgencyRef(CAgencyEmployee cae, int tag);
	// 修改机构列表
	public boolean updateAgency(CAgency ch);
	// 删除机构列表
	public boolean delAgency(CAgency ch);
	// 获得机构联系人
	public List<CAgencyContact> getCAgencyContactList();
	// 获得机构联系人（分页）
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyContactInfo(int pageSize, int pageNo);
	// 获得机构联系人（ID）
	@SuppressWarnings("unchecked")
	public PageBean getAgencyContactById(int pageSize, int pageNo, String agencycode);
	// 修改机构联系人updateCAgencyContact
	public boolean updateCAgencyContact(CAgencyContact cag);
	// 保存机构联系人
	public boolean saveCAgencyContact(CAgencyContact cag);
	// 删除机构联系人
	public boolean delCAgencyContact(CAgencyContact cag);
	// 添加机构简介
	public CAgency getAgencyInfo(String agencycode);
	// 删除机构简介
	public void updateAgencyInfo(CAgency ch);
	// 获取机构资质列表
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyQulificationListByCode(int pageSize,int pageNo,  String pont_code);
	// 添加机构资质
	public boolean saveAgencyQulification(CAgencyQulification ccaq);
	// 删除机构资质
	public boolean delAgencyQulification(CAgencyQulification ccaq);
	// 载入机构资质图片
	public CAgencyQulification getAgencyQulificationByIds(String code, String id);
	// 获取机构地址列表
	@SuppressWarnings("unchecked")
	public PageBean getCAgencyAddressList(int pageSize,int pageNo,String agency_code);
	//根据主键获取机构多地址信息
	public List<Object[]> getCAgencyAddressListByCode(String agency_code);
	//根据主键获取机构多地址信息
	public CAgencyAddress getCAgencyAddress(String agency_code,Integer serialId);
	// 添加机构地址
	public void saveAgencyAddress(CAgencyAddress address);
	// 修改机构地址
	public void updateAgencyAddress(CAgencyAddress address);
	// 删除机构地址
	public void delAgencyAddress(CAgencyAddress address);
	/**
	 *机构 机构联系人字典DaoImp End
	 *经理职权字典Action
	 */
	// 获得经理列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getManagerAuthority( int pageSize,int pageNo);
	// 增加经理列表
	public boolean saveManagerAuthority(CAuthority cau);
	// 删除经理列表
	public boolean delManagerAuthority(CAuthority cau);
	// 获得经理列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getManagerAuthorityEmp( int pageSize,int pageNo,String manager_code);
	// 增加经理列表
	public boolean saveManagerAuthorityEmp(CAuthority cau);
	// 删除经理列表
	public boolean delManagerAuthorityEmp(CAuthority cau);
	/**
	 * 经理职权字典End
	 */
	// 获得员工列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyEmployee(int pageSize,int pageNo);
	// 增加员工列表
	public boolean saveAgencyEmployee(CAgencyEmployee cae);
	// 删除员工列表
	public boolean delAgencyEmployee(String empcode);
	// 获得员工——医疗机构列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getAgencyEmployeeDetail(int pageSize,int pageNo, Map<String, String> map);
	// 增加员工——医疗机构列表
	public boolean saveAgencyEmployeeDetail(CAgencyEmployee cae);
	// 删除员工——医疗机构列表
	public boolean delAgencyEmployeeDetail(CAgencyEmployee cae);
	// 按照省份批量增加员工医院
	public boolean batchAddAgency(String empCode, String provinceCode);
	//经理职权字典End
	//获得Cassette信息字典列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getCassetteInfo(int pageSize,int pageNo, String catalog);
	//获得Cassette信息字典列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getCasCatalogDao(int pageSize,int pageNo);
	//增加药盒操作字典项
	public boolean saveAddDictCas(YhDictCode yhDictCode);
	//修改药盒操作字典项
	public boolean updateAddDictCas(YhDictCode yhDictCode);
	//修改药盒操作字典项
	public boolean delDictCas(YhDictCode yhDictCode);
	
	@SuppressWarnings("unchecked")
	public PageBean getDictCasListDao(int limit, int start, Map<String, String> map);
	// 判断后台已删除记录中是否有主键重复的记录
	public List<YhDictCode> isExist(YhDictCode hDictCode);
}
