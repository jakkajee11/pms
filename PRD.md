# Product Requirements Document (PRD)

| **Project Name** | Corporate Performance Management System (PMS) |
| :--- | :--- |
| **Version** | 1.0 |
| **Status** | Ready for Development |
| **Last Updated** | 2026-02-04 |

---

## 1. Introduction
ระบบ Web Application สำหรับบริหารจัดการและประเมินผลการปฏิบัติงานของพนักงาน (Performance Appraisal) ที่เน้นความยืดหยุ่นในการตั้งค่า Objective, รองรับ Workflow การอนุมัติตามสายงานจริง (Sequential Approval), และมีระบบการให้คะแนนแบบ Rating Scale โดยแบ่งรอบการประเมินออกเป็นการ Check-in และ Final Evaluation

---

## 2. User Roles & Permissions

| Role | Responsibilities |
| :--- | :--- |
| **Admin / HR** | • กำหนด Master Company Objectives<br>• ตั้งค่า Config รายปี (Min/Max Items, Assessment Cycle)<br>• แก้ไขสายการอนุมัติ (Approver Chain) รายบุคคล (Override Org Chart)<br>• ดู Dashboard ภาพรวมและ Export Report |
| **Employee** | • สร้างและจัดการ Objective ของตนเอง<br>• อัปเดต Progress และบันทึก Comment<br>• รับทราบผลการประเมิน |
| **Approver** (Manager) | • อนุมัติ Objective ของลูกน้อง (ตามลำดับขั้น)<br>• ประเมินผล (Rating) และให้ Feedback<br>• ดูประวัติและคะแนนของทีม |

---

## 3. Functional Requirements

### 3.1 System Configuration (HR Module)
1.  **Company Objectives:** HR สามารถสร้างและแก้ไขเป้าหมายหลักขององค์กรได้
2.  **Assessment Cycle Management:**
    * กำหนดรอบการประเมินได้ (เช่น Mid-Year, Year-End)
    * ระบุประเภทของรอบ:
        * **Check-in:** สำหรับติดตามผล (Update Progress & Comment) ไม่มีการตัดเกรด
        * **Final Evaluation:** สำหรับประเมินผลจริง (Scoring & Rating)
3.  **Constraints Setting:**
    * กำหนด **Min & Max Objective Count**: จำนวนข้อขั้นต่ำและสูงสุดที่พนักงานต้องสร้างต่อปี (เช่น Min: 3, Max: 10)

### 3.2 Objective Planning (Employee Module)
1.  **Create Objective:**
    * พนักงานสร้าง Objective ใหม่ หรือเลือก cascade จาก Company Objective
    * ระบบต้อง Validate จำนวนข้อให้เป็นไปตาม Config (Min/Max)
2.  **Weighting:**
    * ระบุน้ำหนักความสำคัญ (Weight %) ของแต่ละข้อ
    * **Validation:** ผลรวม Weight ของทุกข้อต้องเท่ากับ 100% จึงจะสามารถ Submit ได้
3.  **Visibility:** พนักงานเห็นเฉพาะ Objective ของตนเอง (และ Company Objective ที่เกี่ยวข้อง)

### 3.3 Approval Workflow
1.  **Sequential Flow:** การอนุมัติเป็นแบบลำดับขั้น (Step-by-step)
    * *Employee Submit* -> *Approver 1* -> *Approver 2* -> ... -> *Finalized*
2.  **Dynamic Approver Structure:**
    * **Default:** ดึงลำดับหัวหน้างานจาก Organization Chart
    * **Override:** HR สามารถแทรก/ลบ/เปลี่ยนคนอนุมัติใน Flow ของพนักงานรายคนได้ (สำหรับกรณีพิเศษ)
3.  **Rejection Handling:** หาก Approver คนใดคนหนึ่งกด Reject สถานะจะถูกตีกลับไปเป็น Draft ให้พนักงานแก้ไขทันที

### 3.4 Tracking & History
1.  **Progress Update:** พนักงานบันทึกความคืบหน้า (%) และใส่ Comment ได้ตลอดเวลา
2.  **Audit Trail:**
    * ระบบต้องเก็บ Log การแก้ไข Objective ทุกครั้ง (Who, When, Old Value, New Value)
    * เน้นการแสดงผล History หากมีการแก้ไขหลังจากสถานะเป็น Approved แล้ว

### 3.5 Evaluation & Scoring Engine
1.  **Rating System (Type B):**
    * ใช้เกณฑ์ **Rating Scale 1-5** (เช่น 1=Poor, 3=Meet Expectation, 5=Excellent)
2.  **Calculation Logic:**
    * `Objective Score` = `Rating (1-5)` × `Weight (%)`
    * `Total Score` = ผลรวมของ Objective Score ทั้งหมด
    * *Example:*
        * Obj 1 (Weight 50%): Rating 4 -> Score = 2.0
        * Obj 2 (Weight 50%): Rating 3 -> Score = 1.5
        * **Final Score = 3.5 / 5.0**
3.  **Scope of Scoring:**
    * **Check-in Cycle:** ไม่มีการคำนวณ Score (แสดงเพียง Progress)
    * **Final Cycle:** คำนวณ Score ตามสูตรด้านบน

### 3.6 Reporting & Dashboard
1.  **Team Analysis:** คำนวณคะแนนเฉลี่ยแบ่งตาม แผนก (Department) หรือ ทีม (Team)
2.  **Status Tracking:** Dashboard แสดงสถานะปัจจุบันของพนักงาน (Not Started, Draft, Pending Approval, Completed)
3.  **View Access:** หัวหน้าเห็นภาพรวมคะแนนของลูกน้องในสายบังคับบัญชา

### 3.7 Notifications
1.  **Deadline Alert:** แจ้งเตือนล่วงหน้าก่อนปิดระบบ
2.  **Approval Request:** แจ้งเตือน Approver เมื่อถึงคิวของตนเอง
3.  **Status Change:** แจ้งเตือนพนักงานเมื่อ Objective ได้รับการ Approve หรือ Reject

---

## 4. Non-Functional Requirements
* **Data Privacy:** การเข้าถึงข้อมูลต้องผ่าน Authentication & Authorization ที่เข้มงวด (ผู้ใช้อื่นห้ามเห็นข้อมูลข้ามแผนก ยกเว้นได้รับสิทธิ์)
* **Responsiveness:** รองรับการใช้งานผ่าน Desktop และ Tablet
* **Performance:** รองรับการคำนวณคะแนน Real-time บนหน้าจอ Dashboard

---

## 5. Data Schema Concept (Key Entities)

* `Users`: Employee info, Org Chart relation.
* `AppraisalConfigs`: Year, Min/Max count, Cycle type.
* `Objectives`: Title, Description, Weight, Status.
* `ApprovalFlows`: Custom sequence of approvers per user (support HR override).
* `Assessments`: Rating, Reviewer comments, Cycle ID.
* `ObjectiveLogs`: Audit trail records.