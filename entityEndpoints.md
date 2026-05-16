## RoadReport

### Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string |  | Short title of the report |
| `description` | string |  | Detailed description of the issue |
| `category` | `pothole`, `crack`, `illegal_obstacle`, `traffic_sign`, `streetlight`, `flooding`, `other` | Yes | Type of road issue |
| `severity` | `low`, `medium`, `high`, `critical` |  |  |
| `status` | `reported`, `verified`, `assigned`, `in_progress`, `resolved` |  |  |
| `photo_url` | string |  | URL of uploaded photo |
| `ai_analysis` | string |  | AI detection result from image |
| `latitude` | number | Yes |  |
| `longitude` | number | Yes |  |
| `address` | string |  |  |
| `region` | `tashkent`, `samarkand`, `bukhara`, `fergana`, `andijan`, `namangan`, `kashkadarya`, `surkhandarya`, `jizzakh`, `syrdarya`, `navoi`, `khorezm`, `karakalpakstan` |  | Region in Uzbekistan |
| `report_count` | number |  | Number of duplicate reports merged |
| `merged_report_ids` | array |  | IDs of merged duplicate reports |
| `assigned_team` | string |  |  |
| `repair_notes` | string |  |  |
| `reporter_email` | string |  |  |
| `points_awarded` | number |  |  |
| `id` | string |  | Unique record identifier |
| `created_date` | string |  | Record creation timestamp |
| `updated_date` | string |  | Record last update timestamp |
| `created_by` | string |  | Email of the user who created the record |

### Endpoints

### `GET /entities/RoadReport`
List RoadReport records

**Parameters:**
- `q` (query): JSON query filter, e.g. {"status":"active"}
- `limit` (query): Maximum number of records to return
- `skip` (query): Number of records to skip (pagination)
- `sort_by` (query): Field name to sort by. Prefix with '-' for descending order, e.g. -created_date

```javascript
const records = await base44.entities.RoadReport.list();
```

### `POST /entities/RoadReport`
Create a RoadReport record

```javascript
const record = await base44.entities.RoadReport.create({
  // your data
});
```

### `DELETE /entities/RoadReport`
Delete multiple RoadReport records

```javascript
await base44.entities.RoadReport.deleteMany({
  // query filter — WARNING: empty {} deletes ALL records
  category: "pothole"
});
```

### `POST /entities/RoadReport/bulk`
Bulk create RoadReport records

```javascript
const records = await base44.entities.RoadReport.bulkCreate([
  { /* record 1 */ },
  { /* record 2 */ },
]);
```

### `PUT /entities/RoadReport/bulk`
Bulk update RoadReport records

```javascript
// bulk-update is not available via SDK — use the REST API
```

### `PATCH /entities/RoadReport/update-many`
Update many RoadReport records by query

```javascript
// update-many is not available via SDK — use the REST API
```

### `GET /entities/RoadReport/{RoadReport_id}`
Get a RoadReport record by ID

**Parameters:**
- `RoadReport_id` (path): Record ID

```javascript
const record = await base44.entities.RoadReport.get(recordId);
```

### `PUT /entities/RoadReport/{RoadReport_id}`
Update a RoadReport record

**Parameters:**
- `RoadReport_id` (path): Record ID

```javascript
const record = await base44.entities.RoadReport.update(recordId, {
  // fields to update
});
```

### `DELETE /entities/RoadReport/{RoadReport_id}`
Delete a RoadReport record

**Parameters:**
- `RoadReport_id` (path): Record ID

```javascript
await base44.entities.RoadReport.delete(recordId);
```

### `PUT /entities/RoadReport/{RoadReport_id}/restore`
Restore a deleted RoadReport record

**Parameters:**
- `RoadReport_id` (path): Record ID

```javascript
const record = await base44.entities.RoadReport.restore(recordId);
```

## EmergencyRequest

### Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `tire_repair`, `towing`, `locked_car`, `fuel_delivery`, `accident`, `other` | Yes | Type of emergency assistance |
| `description` | string |  |  |
| `latitude` | number | Yes |  |
| `longitude` | number | Yes |  |
| `address` | string |  |  |
| `region` | `tashkent`, `samarkand`, `bukhara`, `fergana`, `andijan`, `namangan`, `kashkadarya`, `surkhandarya`, `jizzakh`, `syrdarya`, `navoi`, `khorezm`, `karakalpakstan` |  |  |
| `status` | `pending`, `dispatched`, `en_route`, `resolved`, `cancelled` |  |  |
| `requester_email` | string |  |  |
| `requester_phone` | string |  |  |
| `assigned_provider` | string |  |  |
| `id` | string |  | Unique record identifier |
| `created_date` | string |  | Record creation timestamp |
| `updated_date` | string |  | Record last update timestamp |
| `created_by` | string |  | Email of the user who created the record |

### Endpoints

### `GET /entities/EmergencyRequest`
List EmergencyRequest records

**Parameters:**
- `q` (query): JSON query filter, e.g. {"status":"active"}
- `limit` (query): Maximum number of records to return
- `skip` (query): Number of records to skip (pagination)
- `sort_by` (query): Field name to sort by. Prefix with '-' for descending order, e.g. -created_date

```javascript
const records = await base44.entities.EmergencyRequest.list();
```

### `POST /entities/EmergencyRequest`
Create a EmergencyRequest record

```javascript
const record = await base44.entities.EmergencyRequest.create({
  // your data
});
```

### `DELETE /entities/EmergencyRequest`
Delete multiple EmergencyRequest records

```javascript
await base44.entities.EmergencyRequest.deleteMany({
  // query filter — WARNING: empty {} deletes ALL records
  type: "tire_repair"
});
```

### `POST /entities/EmergencyRequest/bulk`
Bulk create EmergencyRequest records

```javascript
const records = await base44.entities.EmergencyRequest.bulkCreate([
  { /* record 1 */ },
  { /* record 2 */ },
]);
```

### `PUT /entities/EmergencyRequest/bulk`
Bulk update EmergencyRequest records

```javascript
// bulk-update is not available via SDK — use the REST API
```

### `PATCH /entities/EmergencyRequest/update-many`
Update many EmergencyRequest records by query

```javascript
// update-many is not available via SDK — use the REST API
```

### `GET /entities/EmergencyRequest/{EmergencyRequest_id}`
Get a EmergencyRequest record by ID

**Parameters:**
- `EmergencyRequest_id` (path): Record ID

```javascript
const record = await base44.entities.EmergencyRequest.get(recordId);
```

### `PUT /entities/EmergencyRequest/{EmergencyRequest_id}`
Update a EmergencyRequest record

**Parameters:**
- `EmergencyRequest_id` (path): Record ID

```javascript
const record = await base44.entities.EmergencyRequest.update(recordId, {
  // fields to update
});
```

### `DELETE /entities/EmergencyRequest/{EmergencyRequest_id}`
Delete a EmergencyRequest record

**Parameters:**
- `EmergencyRequest_id` (path): Record ID

```javascript
await base44.entities.EmergencyRequest.delete(recordId);
```

### `PUT /entities/EmergencyRequest/{EmergencyRequest_id}/restore`
Restore a deleted EmergencyRequest record

**Parameters:**
- `EmergencyRequest_id` (path): Record ID

```javascript
const record = await base44.entities.EmergencyRequest.restore(recordId);
```

## Notification

### Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `user_email` | string | Yes | Email of the user this notification is for |
| `request_id` | string |  | Related emergency request ID |
| `title` | string | Yes |  |
| `message` | string | Yes |  |
| `type` | `status_change`, `dispatched`, `en_route`, `resolved`, `cancelled`, `general` |  |  |
| `is_read` | boolean |  |  |
| `id` | string |  | Unique record identifier |
| `created_date` | string |  | Record creation timestamp |
| `updated_date` | string |  | Record last update timestamp |
| `created_by` | string |  | Email of the user who created the record |

### Endpoints

### `GET /entities/Notification`
List Notification records

**Parameters:**
- `q` (query): JSON query filter, e.g. {"status":"active"}
- `limit` (query): Maximum number of records to return
- `skip` (query): Number of records to skip (pagination)
- `sort_by` (query): Field name to sort by. Prefix with '-' for descending order, e.g. -created_date

```javascript
const records = await base44.entities.Notification.list();
```

### `POST /entities/Notification`
Create a Notification record

```javascript
const record = await base44.entities.Notification.create({
  // your data
});
```

### `DELETE /entities/Notification`
Delete multiple Notification records

```javascript
await base44.entities.Notification.deleteMany({
  // query filter — WARNING: empty {} deletes ALL records
  user_email: "Example user_email"
});
```

### `POST /entities/Notification/bulk`
Bulk create Notification records

```javascript
const records = await base44.entities.Notification.bulkCreate([
  { /* record 1 */ },
  { /* record 2 */ },
]);
```

### `PUT /entities/Notification/bulk`
Bulk update Notification records

```javascript
// bulk-update is not available via SDK — use the REST API
```

### `PATCH /entities/Notification/update-many`
Update many Notification records by query

```javascript
// update-many is not available via SDK — use the REST API
```

### `GET /entities/Notification/{Notification_id}`
Get a Notification record by ID

**Parameters:**
- `Notification_id` (path): Record ID

```javascript
const record = await base44.entities.Notification.get(recordId);
```

### `PUT /entities/Notification/{Notification_id}`
Update a Notification record

**Parameters:**
- `Notification_id` (path): Record ID

```javascript
const record = await base44.entities.Notification.update(recordId, {
  // fields to update
});
```

### `DELETE /entities/Notification/{Notification_id}`
Delete a Notification record

**Parameters:**
- `Notification_id` (path): Record ID

```javascript
await base44.entities.Notification.delete(recordId);
```

### `PUT /entities/Notification/{Notification_id}/restore`
Restore a deleted Notification record

**Parameters:**
- `Notification_id` (path): Record ID

```javascript
const record = await base44.entities.Notification.restore(recordId);
```

## User

### Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `email` | string | Yes | The email of the user |
| `full_name` | string | Yes | The full name of the user |
| `role` | `user`, `admin`, `repair_team` |  |  |
| `reward_points` | number |  |  |
| `reports_count` | number |  |  |
| `language` | `en`, `uz`, `ru` |  |  |
| `region` | `tashkent`, `samarkand`, `bukhara`, `fergana`, `andijan`, `namangan`, `kashkadarya`, `surkhandarya`, `jizzakh`, `syrdarya`, `navoi`, `khorezm`, `karakalpakstan` | Yes |  |
| `phone` | string | Yes |  |
| `id` | string |  | Unique record identifier |
| `created_date` | string |  | Record creation timestamp |
| `updated_date` | string |  | Record last update timestamp |
| `created_by` | string |  | Email of the user who created the record |

### Endpoints

### `GET /entities/User`
List User records

**Parameters:**
- `q` (query): JSON query filter, e.g. {"status":"active"}
- `limit` (query): Maximum number of records to return
- `skip` (query): Number of records to skip (pagination)
- `sort_by` (query): Field name to sort by. Prefix with '-' for descending order, e.g. -created_date

```javascript
const records = await base44.entities.User.list();
```

### `POST /entities/User`
Create a User record

```javascript
const record = await base44.entities.User.create({
  // your data
});
```

### `GET /entities/User/{User_id}`
Get a User record by ID

**Parameters:**
- `User_id` (path): Record ID

```javascript
const record = await base44.entities.User.get(recordId);
```

### `PUT /entities/User/{User_id}`
Update a User record

**Parameters:**
- `User_id` (path): Record ID

```javascript
const record = await base44.entities.User.update(recordId, {
  // fields to update
});
```

### `DELETE /entities/User/{User_id}`
Delete a User record

**Parameters:**
- `User_id` (path): Record ID

```javascript
await base44.entities.User.delete(recordId);
```