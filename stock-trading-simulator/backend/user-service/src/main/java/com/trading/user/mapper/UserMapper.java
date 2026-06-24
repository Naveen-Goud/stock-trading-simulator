package com.trading.user.mapper;

import com.trading.user.dto.UserResponse;
import com.trading.user.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponse toResponse(User user);
}
