/***
 * 表attendance_record实体类
 */
package financial;

import java.util.Date;

//import java.math.Double;

public class BookHotel implements java.io.Serializable {
	private static final long serialVersionUID = 1L;

	private Integer id;
	private String emp_code;
	private String emp_name;
	private String city;
	private String destination;
	private String arrival_date;
	private String leave_date;
	private Integer live_days;
	private String arrival_time;
	private Integer live_persons;
	private String receive_phone;
	private String private_price;
	private String remark;
	private String occ_time;
	private String hotel_name;
	private String hotel_addr;
	private String hotel_tel;
	private String hotel_href;
	private String hotel_room;
	private String hotel_price;
	private String breakfast_flag;
	private String keep_time;
	private String payment;
	private String distance;
	private String person_evaluation;
	private String order_flag;

	public Integer getId() {
		return id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getEmp_code() {
		return emp_code;
	}

	public void setEmp_code(String empCode) {
		emp_code = empCode;
	}

	public String getEmp_name() {
		return emp_name;
	}

	public void setEmp_name(String empName) {
		emp_name = empName;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

	public String getDestination() {
		return destination;
	}

	public void setDestination(String destination) {
		this.destination = destination;
	}


	public Integer getLive_days() {
		return live_days;
	}

	public void setLive_days(Integer liveDays) {
		live_days = liveDays;
	}


	public Integer getLive_persons() {
		return live_persons;
	}

	public void setLive_persons(Integer livePersons) {
		live_persons = livePersons;
	}


	public String getHotel_name() {
		return hotel_name;
	}

	public void setHotel_name(String hotelName) {
		hotel_name = hotelName;
	}

	public String getHotel_addr() {
		return hotel_addr;
	}

	public void setHotel_addr(String hotelAddr) {
		hotel_addr = hotelAddr;
	}

	public String getHotel_tel() {
		return hotel_tel;
	}

	public void setHotel_tel(String hotelTel) {
		hotel_tel = hotelTel;
	}

	public String getHotel_href() {
		return hotel_href;
	}

	public void setHotel_href(String hotelHref) {
		hotel_href = hotelHref;
	}

	public String getHotel_room() {
		return hotel_room;
	}

	public void setHotel_room(String hotelRoom) {
		hotel_room = hotelRoom;
	}

	public String getHotel_price() {
		return hotel_price;
	}

	public void setHotel_price(String hotelPrice) {
		hotel_price = hotelPrice;
	}

	public String getBreakfast_flag() {
		return breakfast_flag;
	}

	public void setBreakfast_flag(String breakfastFlag) {
		breakfast_flag = breakfastFlag;
	}

	public String getKeep_time() {
		return keep_time;
	}

	public void setKeep_time(String keepTime) {
		keep_time = keepTime;
	}

	public String getPayment() {
		return payment;
	}

	public void setPayment(String payment) {
		this.payment = payment;
	}

	public String getDistance() {
		return distance;
	}

	public void setDistance(String distance) {
		this.distance = distance;
	}

	public String getPerson_evaluation() {
		return person_evaluation;
	}

	public void setPerson_evaluation(String personEvaluation) {
		person_evaluation = personEvaluation;
	}

	public String getOrder_flag() {
		return order_flag;
	}

	public void setOrder_flag(String orderFlag) {
		order_flag = orderFlag;
	}

	public String getArrival_date() {
		return arrival_date;
	}

	public void setArrival_date(String arrivalDate) {
		arrival_date = arrivalDate;
	}

	public String getLeave_date() {
		return leave_date;
	}

	public void setLeave_date(String leaveDate) {
		leave_date = leaveDate;
	}

	public String getArrival_time() {
		return arrival_time;
	}

	public void setArrival_time(String arrivalTime) {
		arrival_time = arrivalTime;
	}

	public String getOcc_time() {
		return occ_time;
	}

	public void setOcc_time(String occTime) {
		occ_time = occTime;
	}

	public String getReceive_phone() {
		return receive_phone;
	}

	public void setReceive_phone(String receivePhone) {
		receive_phone = receivePhone;
	}

	public String getPrivate_price() {
		return private_price;
	}

	public void setPrivate_price(String privatePrice) {
		private_price = privatePrice;
	}

	public String getRemark() {
		return remark;
	}

	public void setRemark(String remark) {
		this.remark = remark;
	}

}