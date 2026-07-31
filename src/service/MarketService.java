package service;

import java.util.List;

import dictinfo.DeptEmployee;

import market.*;
import util.PageBean;

public interface MarketService
{
	
	List<DeptEmployee> getDeptEmployee();
	
	/**
	 * 标书编写 / 项目进度明细(附件、费用)
	 * 
	 * @author Pumbaa
	 * @2015-6-10 11:30:03
	 */
	// 获得标书列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectBidPage( int pageSize,  int pageNo,  String prjcode,  String fromdate,  String thrudate);
	
	// 根据主键获取唯一记录
	public ProjectBid getProjectBidById(String serialNo);
	
	// 增加标书信息
	public boolean saveProjectBid(ProjectBid pb);
	
	// 修改标书信息
	public boolean updateProjectBid(ProjectBid pb);
	
	// 删除标书信息
	public boolean delProjectBid(ProjectBid pb);
	
	// 获得项目进度明细列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectRecordPage(final int pageSize, final int pageNo, final String prjcode);
	
	// 根据主键获取唯一记录
	public ProjectRecord getProjectRecordById(String prjcode, String recordid);
	
	// 增加项目进度明细信息
	public boolean saveProjectRecord(ProjectRecord pr);
	
	// 修改项目进度明细信息
	public boolean updateProjectRecord(ProjectRecord pr);
	
	// 删除项目进度明细信息
	public boolean delProjectRecord(ProjectRecord pr);
	
	// 获得项目进度明细附件列表
	public List<ProjectRecordAttachment> getProjectRecordAttachmentListByCode(final String recordid);
	
	// 根据id获得项目进度明细附件
	public ProjectRecordAttachment getProjectRecordAttachmentByIds(String recordid, String attachid);
	
	// 添加项目进度明细附件
	public boolean saveProjectRecordAttachment(ProjectRecordAttachment pra);
	
	// 删除项目进度明细附件
	public boolean delProjectRecordAttachment(ProjectRecordAttachment pra);
	
	// 获得项目进度明细费用列表
	public List<ProjectRecordCharge> getProjectRecordChargeListByCode(final String recordid);
	
	// 根据id获得项目进度明细费用
	public ProjectRecordCharge getProjectRecordChargeByIds(String recordid, String chargeid);
	
	// 添加项目进度明细费用
	public boolean saveProjectRecordCharge(ProjectRecordCharge prc);
	
	// 删除项目进度明细费用
	public boolean delProjectRecordCharge(ProjectRecordCharge prc);
	
	/**
	 * Pumbaa END
	 */
	
	/**
	 * 代理商授权字典
	 * 
	 * @author Bridge
	 */
	
	/**
	 * 获取代理商授权列表 wangyunqiao 2015-06-10
	 * 
	 * @param int limit,int start
	 * @return PageBean
	 */
	/*
	 * @SuppressWarnings("unchecked") public PageBean getAgencyAuthList(int
	 * limit,int start);
	 */

	/**
	 * 添加代理商授权列表 wangyunqiao 2015-06-10
	 * 
	 * @param AgencyAuth
	 *            aa
	 * @return boolean
	 */
	public boolean saveAgencyAuth(AgencyAuth aa);
	
	/**
	 * 添加代理商授权列表 wangyunqiao 2015-06-10
	 * 
	 * @param AgencyAuth
	 *            aa
	 * @return boolean
	 */
	public boolean updateAgencyAuth(AgencyAuth aa);
	
	/**
	 * 删除代理商授权列表 wangyunqiao 2015-06-11
	 * 
	 * @param String
	 *            agency_code,String prj_code
	 * @return boolean
	 */
	public boolean deleteAgencyAuth(String agency_code, String prj_code);
	
	/**
	 * 获取代理商授权列表+条件 wangyunqiao 2015-06-11
	 * 
	 * @param int limit,int start, String agency_code, String prj_code, Date
	 *        sign_date
	 * @return PageBean
	 */
	@SuppressWarnings("unchecked")
	public PageBean getAgencyAuthList(int limit, int start, String agency_code, String prj_code, String sign_bdate, String sign_edate);
	
	/**
	 * 下载代理商授权附件 wangyunqiao 2015-06-12
	 * 
	 * @param String
	 *            agency_code,String prj_code
	 * @return boolean
	 */
	public AgencyAuth downloadAgencyAuthImg(String agency_code, String prj_code);
	
	public Boolean checkProjectname(String agencyCode, String projectCode);
	
	public AgencyAuth get(String agencyCode, String projectCode);
	/**
	 * 代理商授权字典 END
	 * 
	 */
}
