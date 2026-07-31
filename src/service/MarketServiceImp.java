package service;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import project.MessageRecord;

import market.*;
import util.PageBean;
import dao.CommonDao;
import dao.MarketDao;
import dao.MessageDao;
import dao.ZdDao;
import dictinfo.DeptEmployee;
import dictinfo.XtDept;

public class MarketServiceImp implements MarketService
{

	private MarketDao marketDao;
	
	private ZdDao zdDao;
	
	private MessageDao messageDao;

	private CommonDao commonDao;
	
	public void setCommonDao(CommonDao commonDao)
	{
		this.commonDao = commonDao;
	}

	public void setMarketDao(MarketDao marketDao)
	{
		this.marketDao = marketDao;
	}

	public void setZdDao(ZdDao zdDao)
	{
		this.zdDao = zdDao;
	}

	public void setMessageDao(MessageDao messageDao)
	{
		this.messageDao = messageDao;
	}

	public List<DeptEmployee> getDeptEmployee()
	{
		List<DeptEmployee> roots = new ArrayList<DeptEmployee>();
		List<XtDept> deptList = zdDao.getDeptList();
		List<Object[]> employeeList = zdDao.getEmployeeList();
		for (XtDept xd : deptList)
		{
			DeptEmployee root = new DeptEmployee();
			root.setCode(xd.getCode());
			//以code作为前台部门的id
			root.setContact_weichat_no(xd.getCode());
			root.setName(xd.getName());
			root.setLeaf(false);
			
			for (int i = 0; i < employeeList.size(); i++)
			{
				Object[] o = employeeList.get(i);
				String code = (String) o[0];
				String contact_weichat_no = (String)o[1];
				String name = (String) o[2];
				String dept_code = (String) o[3];
				if(xd.getCode().equals(dept_code))
				{
					DeptEmployee child = new DeptEmployee();
					child.setCode(code);
					child.setContact_weichat_no(contact_weichat_no);
					child.setName(name);
					child.setLeaf(true);
					child.setParent_id(dept_code);
					
					//chlid.setParent(root);
					root.getChildren().add(child);
				}
			}
			roots.add(root);
		}
		return roots;
	}
	/**
	 * 标书编写 / 项目进度明细(附件、费用)
	 * 
	 * @author Pumbaa
	 * @2015-6-10 11:30:03
	 */
	// 获得标书列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectBidPage( int pageSize,  int pageNo, String prjcode, String fromdate, String thrudate)
	{
		return marketDao.getProjectBidPage(pageSize, pageNo, prjcode, fromdate, thrudate);
	}

	// 根据主键获取唯一记录
	public ProjectBid getProjectBidById(String serialNo)
	{
		return marketDao.getProjectBidById(serialNo);
	}
	
	// 增加标书信息
	public boolean saveProjectBid(ProjectBid pb)
	{
		// ----------------------------插入消息队列
		MessageRecord mr = new MessageRecord();
		mr.setMessage_id(commonDao.getNewId("max_message_id"));
		String weichatNo = zdDao.getEmployee(pb.getBid_emp()).getContact_weichat_no();
		// 招标信息
		mr.setMessage_type("7");
		mr.setMessage_content("有新的招标信息，单号：" + "<a href=\"http://www.xydy-pas.com/webChat/bid.do?method=findProjectBid&serialNo=" + pb.getSerial_no()+ "\">"+pb.getSerial_no()+"查看详情</a>");
		mr.setSend_emp(pb.getBid_emp_name());
		mr.setWechat_no(weichatNo);
		mr.setReceive_emp(weichatNo);
		mr.setOccur_time(new Timestamp(new Date().getTime()));
		mr.setStatus("2");
		messageDao.saveMessageRecord(mr);
		return marketDao.saveProjectBid(pb);
	}

	// 修改标书信息
	public boolean updateProjectBid(ProjectBid pb)
	{
		// ----------------------------插入消息队列
		MessageRecord mr = new MessageRecord();
		mr.setMessage_id(commonDao.getNewId("max_message_id"));
		String weichatNo = zdDao.getEmployee(pb.getBid_emp()).getContact_weichat_no();
		// 招标信息
		mr.setMessage_type("7");
		mr.setMessage_content("招标信息发生变化，单号：" + "<a href=\"http://www.xydy-pas.com/webChat/bid.do?method=findProjectBid&serialNo=" + pb.getSerial_no()+ "\">"+pb.getSerial_no()+"查看详情</a>");
		mr.setSend_emp(pb.getBid_emp_name());
		mr.setWechat_no(weichatNo);
		mr.setReceive_emp(weichatNo);
		mr.setOccur_time(new Timestamp(new Date().getTime()));
		mr.setStatus("2");
		messageDao.saveMessageRecord(mr);
		return marketDao.updateProjectBid(pb);
	}

	// 删除标书信息
	public boolean delProjectBid(ProjectBid pb)
	{
		return marketDao.delProjectBid(pb);
	}
	
	// 获得项目进度明细列表(分页+条件)
	@SuppressWarnings("unchecked")
	public PageBean getProjectRecordPage(final int pageSize, final int pageNo,final String prjcode)
	{
		return marketDao.getProjectRecordPage(pageSize, pageNo, prjcode);
	}

	// 根据主键获取唯一记录
	public ProjectRecord getProjectRecordById(String prjcode,String recordid)
	{
		return marketDao.getProjectRecordById(prjcode, recordid);
	}
	
	// 增加项目进度明细信息
	public boolean saveProjectRecord(ProjectRecord pr)
	{
		return this.marketDao.saveProjectRecord(pr);
	}

	// 修改项目进度明细信息
	public boolean updateProjectRecord(ProjectRecord pr)
	{
		return this.marketDao.updateProjectRecord(pr);
	}

	// 删除项目进度明细信息
	public boolean delProjectRecord(ProjectRecord pr)
	{
		return this.marketDao.delProjectRecord(pr);
	}
	
	//获得项目进度明细附件列表
	public List<ProjectRecordAttachment> getProjectRecordAttachmentListByCode(final String recordid)
	{
		return this.marketDao.getProjectRecordAttachmentListByCode(recordid);
	}
	
	//根据id获得项目进度明细附件
	public ProjectRecordAttachment getProjectRecordAttachmentByIds(String recordid,String attachid)
	{
		return this.marketDao.getProjectRecordAttachmentByIds(recordid, attachid);
	}
	
	//添加项目进度明细附件
	public boolean saveProjectRecordAttachment(ProjectRecordAttachment pra)
	{
		return this.marketDao.saveProjectRecordAttachment(pra);
	}
	
	//删除项目进度明细附件
	public boolean delProjectRecordAttachment(ProjectRecordAttachment pra)
	{
		return this.marketDao.delProjectRecordAttachment(pra);
	}
	
	//获得项目进度明细费用列表
	public List<ProjectRecordCharge> getProjectRecordChargeListByCode(final String recordid)
	{
		return this.marketDao.getProjectRecordChargeListByCode(recordid);
	}
	
	//根据id获得项目进度明细费用
	public ProjectRecordCharge getProjectRecordChargeByIds(String recordid,String chargeid)
	{
		return this.marketDao.getProjectRecordChargeByIds(recordid, chargeid);
	}
	
	//添加项目进度明细费用
	public boolean saveProjectRecordCharge(ProjectRecordCharge prc)
	{
		return this.marketDao.saveProjectRecordCharge(prc);
	}
	
	//删除项目进度明细费用
	public boolean delProjectRecordCharge(ProjectRecordCharge prc)
	{
		return this.marketDao.delProjectRecordCharge(prc);
	}
	/**
	 * Pumbaa END
	 */
	
	
	
	
	 /**
	     * 代理商授权字典
	     * 
	     * @author Bridge
	     */

	  /*  *//**
	     * 获取代理商授权列表 wangyunqiao 2015-06-10
	     * 
	     * @param
	     * @return
	     *//*
	    @SuppressWarnings("unchecked")
	    public PageBean getAgencyAuthList(int limit, int start)
	    {
		return marketDao.getAgencyAuthInfo(limit, start);
	    };*/

	    /**
	     * 添加代理商授权列表 wangyunqiao 2015-06-10
	     * 
	     * @param  aa
	     * @return
	     */
	    public boolean saveAgencyAuth(AgencyAuth aa)
	    {
		marketDao.saveAgencyAuth(aa);
		return true;
	    };
	    
	    /**
		 * 添加代理商授权列表  wangyunqiao 2015-06-10
		 * 
		 * @param AgencyAuth aa
		 * @return
		 */
		public boolean updateAgencyAuth(AgencyAuth aa){
		    marketDao.updateAgencyAuth(aa);
		    return true;
		}
		
		/**
		 * 删除代理商授权列表  wangyunqiao 2015-06-11
		 * 
		 * @param String agency_code,String prj_code
		 * @return boolean
		 */
		public boolean deleteAgencyAuth(String agency_code,String prj_code){
		    marketDao.delAgencyAuth(agency_code, prj_code);
		    return true;
		};

		/**
		 * 删除代理商授权列表  wangyunqiao 2015-06-11
		 * 
		 * @param int limit,int start, String agency_code, String prj_code, Date sign_date
		 * @return PageBean
		 */
		@SuppressWarnings("unchecked")
		public PageBean getAgencyAuthList(int limit,int start, String agency_code, String prj_code, String sign_bdate,String sign_edate){
		    return marketDao.getAgencyAuthInfo(limit, start, agency_code, prj_code, sign_bdate,sign_edate);
		};
		
		/**
		 * 下载代理商授权附件  wangyunqiao 2015-06-12
		 * 
		 * @param String agency_code,String prj_code
		 * @return boolean
		 */
		public AgencyAuth downloadAgencyAuthImg(String agency_code,String prj_code){
		    return marketDao.downloadAgencyAuthImg(agency_code, prj_code);
		}
		
		@Override
		public Boolean checkProjectname(String agencyCode, String projectCode)
		{
			if (get(agencyCode, projectCode) == null)
			{
				return true;
			} else if (!marketDao.belongAgecySys(agencyCode, projectCode))
			{
				return true;
			}
			return false;
		}
		
		public AgencyAuth get(String agencyCode, String projectCode){
			return marketDao.downloadAgencyAuthImg(agencyCode, projectCode);
		}
	    /**
	     * 代理商授权字典 END
	     * 
	     */
}