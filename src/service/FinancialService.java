package service;

import java.io.File;
import java.util.List;
import java.util.Map;

import financial.AttendanceDetail;
import financial.BookHotel;
import financial.FYRemitClaim;

import util.PageBean;

public interface FinancialService
{
	
	// 获得机票信息
	public List<Object[]> getExcelTicketInfo(Map<String, String> map);
	// 获得机票信息列表(分页)
	@SuppressWarnings("unchecked")
	public PageBean getTicketInfo( int pageSize,  int pageNo,  Map<String, String> map);
	
	public void saveExcel(File excel) throws Exception;
	
	public String saveRemitExcel(File excel) throws Exception;
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceRecord(int pageSize, int pageNo);
	
	@SuppressWarnings("unchecked")
	public PageBean getRemitAcctRecord(int pageSize, int pageNo,Map<String, String> map);
	
	@SuppressWarnings("unchecked")
	public PageBean getRemitClaimRecord(int pageSize, int pageNo,int remitId);
	
	public void saveRemitAndSale(Map<String, String> map);
	
	public boolean saveAttendanceDetail(String empCode);
	//保存回款认证信息
	public void saveClaim(FYRemitClaim claim);
	//取消回款认证信息
	public void cancleClaim(int claimId);
	
	public void updateAttendanceDetail(AttendanceDetail detail);
	
	public boolean delAttendanceDetail(int id);
	
	public boolean deleteRemitAcct(int remitId);
	
	@SuppressWarnings("unchecked")
	public PageBean getAttendanceDetail(int pageSize, int pageNo, String empCode);
	
	// 查询代理商
	public List<Object[]> rptMSByClientRpt(final Map<String, String> map);
	
	//酒店预定
	@SuppressWarnings("unchecked")
	public PageBean getBookHotelList(int pageSize, int pageNo,Map<String,String> map);
	
	public boolean updateBookHotelCheck(BookHotel bh);
	
	public boolean cancelBookHotelCheck(BookHotel bh);
	
	public String getWeiChatNo(String code);
	/**
	 * 员工查询考勤Action End
	 */
}
